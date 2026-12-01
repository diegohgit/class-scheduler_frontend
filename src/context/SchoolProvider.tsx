import { createContext, useState, useEffect, ReactNode } from "react"
import { useBlocker } from "react-router-dom";
import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
import { Class as ClassType } from "../types/class";
import { SchoolContextType } from "../types/SchoolContextType";
import { Student, SelectedStudentType, StudentsList } from "../types/student";
import { TimeType, DayType } from "../types/timeType";
import { ChapterType } from "../types/contentType";
import { SectionType } from "../types/contentType";


const SchoolContext = createContext<SchoolContextType|null>(null);

const SchoolProvider = ({ children }: { children: ReactNode }) => {



  //Get version to know if the current app version is production.
  const version = import.meta.env.VITE_BASE_PATH;
  const isProduction = version === "/class-scheduler/";



  //States to store student, day and time selected to schedule a class.
  const [ selStudent, setSelStudent ] = useState<SelectedStudentType | null>(null);
  const [ selDay, setSelDay ] = useState<DayType|null>(null);
  const [ time, setTime]      = useState<TimeType>({starts:'', ends:''});



  //State to show/hide the modal.
  const [ modal, setModal ] = useState(false);

  //Function to show/hide the modal.
  const handleClickModal = () => {
    setModal(!modal)
  }



  //State to store the class to be shown in the modal.
  const [ classModal, setClassModal ] = useState<ClassType | null>(null);
  //Function to set the class to be shown in the modal.
  const handleClassModal = (classModal:ClassType|null) => {

    if(!classModal){
      setClassModal(null);
      setSelStudent(null);
      return;
    }

    setClassModal(classModal);

    setSelStudent({ id   : classModal.student_id,
                    name : classModal.first_name +" "+ (classModal.last_name ?? ""),
                    class_notes      : classModal.class_notes,
                    class_notes_date : classModal.class_notes_date,});
  }



  //Expand/hide class notes in ModalClass
  const [expanded, setExpanded] = useState(false);

  //Function to set the time parameters to be displayed on the modal.
  const handleSetTime: SchoolContextType['handleSetTime'] = (
    { day, currentTime, finalSpaceMin, matchData,}) => 
  {

    setSelDay(day);

    if(!matchData){
      //Get the hour part from currentTime to calculate nextHour
      const currHour = currentTime.split(':')[0];
      const nextHour = parseInt(currHour) + 1;
      
      const formatCurrHr = currHour.toString().padStart(2, '0');
      const formatNextHr = nextHour.toString().padStart(2, '0');

      /*  If finalSpaceMin has value, is because there is a class 
          in the current hour, so 'ends' will be the start of the next class.
          Else finalSpaceMin has no value is because there's no class
          in the current hour block, so 'ends' will be the nextHour + ':00'.
      */
      const ends = finalSpaceMin ? formatCurrHr + ':' +finalSpaceMin 
                                 : formatNextHr + ':00';

      setTime({'starts':currentTime, "ends": ends});
    }else{

      setTime({'starts':matchData.starts, "ends": matchData.ends});
    }
  }



  //State to show the duration of a class.
  const [classLength, setClassLength] = useState('');

  //Function to calculate the duration of a class.
  dayjs.extend(duration);
  const getDuration = (time:TimeType) => {
    //To calculate duration dayjs() requires any date 
    //in order to work with a "yyyy-mm-dd 00:00" format.
    const baseDate = "2026-01-01";

    const timeEnds = time.ends === "00:00" ? "24:00" : time.ends;

    let start = dayjs(`${baseDate} ${time.starts}`);
    let end   = dayjs(`${baseDate} ${timeEnds}`);

    //In case we were working with a start hour in one day
    //and end hour to the next day.
    // if(end.isBefore(start)){ end = end.add(1, "day"); }

    //Return total minutes and hours
    return dayjs.duration(end.diff(start));
  }



  //Get time in a '24Hr 50min' format.
  const getFormatedDuration = (time:TimeType) => {

    const diff = getDuration(time);

    const totalH = diff.hours()   ? diff.hours()+'hr' : '';
    const totalM = diff.minutes() ? diff.minutes()+'min' : '';

    setClassLength(totalH+' '+totalM);
  }

  //Calculate class duration
  useEffect(() => {

    if(time) getFormatedDuration(time);
  }, [time])



  //Variable to show if the current day has been selected.
  const today = new Date().toLocaleDateString("en-US", {
          weekday: 'long'
        });



  //State to handle birthdate validation
  const [validDate, setValidDate] = useState(false)



  //State to define if its allowed to navigate
  //after creating or updating a student.
  const [shouldNavigate, setShouldNavigate] = useState(false)



  //Custom hook to warn user of unsaved changes 
  //when trying to navigate to a different route.
  const useChangesProtection = (isDirty:boolean) => {
    const blocker = useBlocker(isDirty)

    // Warn user of unsaved changes when trying 
    // to navigate to a different route
    useEffect(() => {
      if(blocker.state !== "blocked") return;

      //Validate shouldNavigate so we don't have to wait until isDirty comes false.
      if(shouldNavigate === false){
        const confirm = window.confirm(  
                          "You have unsaved changes. Are you sure you want to leave this page?");

        confirm ? blocker.proceed() : blocker.reset();

      }else{
        blocker.proceed();
        setShouldNavigate(false);
      }

    }, [blocker, shouldNavigate]);

    // Warn user of unsaved changes when trying to close the tab or browser
    //it also works when trying to refresh the page
    useEffect(() => {
      const handler = (e: BeforeUnloadEvent) => {
        if (!isDirty) return;

        //Stop the unload process
        e.preventDefault();

        //Chrome requires returnValue to be set
        //e.returnValue = "";
      };

      window.addEventListener("beforeunload", handler);
      return () => window.removeEventListener("beforeunload", handler);
    }, [isDirty]);
  }



  //Function to filter by students name or level
  const filterStudents: SchoolContextType['filterStudents'] = 
    ({records, inpValue}):StudentsList[]|null => {

      if(inpValue?.length > 1){
        const studentsName = inpValue.toLowerCase();

        const filteredRecords = records.filter(student => { 
          return student?.first_name?.toLowerCase().includes(studentsName) 
                || student?.last_name?.toLowerCase().includes(studentsName)  
                || student?.level?.name?.toLowerCase().includes(studentsName);
        });
        return filteredRecords.length > 0 ? filteredRecords : null;
      }
      return null;
  }



  //States and handler to show/hide modal chapter.
  const [modalChapter, setModalChapter] = useState(false);
  const [ selChapter, setSelChapter ]   = useState<ChapterType|null>(null);

  const handleModalChapter = () => {
    setModalChapter(!modalChapter);
  }



  //Order alphabetically considering numbers too.
  // T can be any type, but it MUST have a property called name,
  // and that property must be a string.
  const alphabetical:SchoolContextType['alphabetical'] = (a, b):number => 
                      a.name.localeCompare( b.name,
                                            undefined,
                                            { numeric: true,
                                              sensitivity: "base"}
                                            );



  //states to handle configuration's modal.
  const [modalConfiguration, setModalConfiguration] = useState(false);

  const handleModalConfiguration = () => {
    setModalConfiguration(!modalConfiguration);
  }



  //states to handle section's modal.
  const [modalSection, setModalSection] = useState(false);
  const [ selSection, setSelSection ]   = useState<SectionType|null>(null);

  const handleModalSection = () => {
    setModalSection(!modalSection);
  }



  //Validate strings
  const validString = (text:string) => {
    if(text){
      const spacesFree = text.trim();

      if(spacesFree.length) return true;
    }

    return false;
  }



  //Calculate when was the last class notes entry.
  const getFormattedDate = (date:string):string => {

    const entryDate = dayjs(date);
    const today = dayjs();

    //Calculate how many days have passed since the last entry date.
    const days = today.startOf("day").diff(entryDate.startOf("day"), "day");

    if(days === 0) return "Today";
    if(days === 1) return "Yesterday";

    //If theres more than 1 day it will return the date;
    return entryDate.format("DD/MMM/YYYY");
  }



  return (
    <SchoolContext.Provider 
      value = {{
        isProduction,
        handleClickModal,
        modal, setModal,
        selStudent, setSelStudent,
        selDay, setSelDay,
        handleSetTime,
        time, setTime,
        getDuration,
        classLength,
        handleClassModal,
        classModal, setClassModal,
        expanded, setExpanded,
        today,
        useChangesProtection,
        filterStudents,
        modalChapter, setModalChapter,
        handleModalChapter,
        selChapter, setSelChapter,
        alphabetical,
        modalConfiguration, setModalConfiguration,
        handleModalConfiguration,
        validString,
        modalSection, setModalSection,
        handleModalSection,
        selSection, setSelSection,
        validDate, setValidDate,
        shouldNavigate, setShouldNavigate,
        getFormattedDate,
      }}

    >{children}
    </SchoolContext.Provider>
  )
}

export default SchoolContext

export {
  SchoolProvider
}
