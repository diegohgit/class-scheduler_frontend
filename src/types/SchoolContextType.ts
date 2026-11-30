import { StudentsList, SelectedStudentType } from "./student";
import { Class as ClassType } from "./class";
import { TimeType, DayType } from "./timeType";
import type { Duration } from 'dayjs/plugin/duration';
import { ChapterType, SectionType } from "./contentType";

export interface SchoolContextType {

  isProduction     : boolean;
  handleClickModal : ()=> void;
  modal            : boolean;
  setModal         : React.Dispatch<React.SetStateAction<boolean>>;
  selStudent       : SelectedStudentType|null;
  setSelStudent    : React.Dispatch<React.SetStateAction<SelectedStudentType|null>>;
  selDay           : DayType|null;
  setSelDay        : React.Dispatch<React.SetStateAction<DayType|null>>;
  handleSetTime    : (params: { day: DayType;
                                currentTime   : string;
                                finalSpaceMin : string;
                                matchData     : ClassType|null;})=> void;
  time             : TimeType|null;
  setTime          : React.Dispatch<React.SetStateAction<TimeType|null>>;
  getDuration      : (time: { starts: string; ends: string }) => Duration;
  classLength      : string;
  handleClassModal : (classModal:ClassType|null)=> void;
  classModal       : ClassType|null;
  setClassModal    : React.Dispatch<React.SetStateAction<ClassType|null>>;
  expanded         : boolean;
  setExpanded      : React.Dispatch<React.SetStateAction<boolean>>;
  today            : string;
  useChangesProtection  : (isDirty:boolean)=> void;
  filterStudents        : (params: { records:StudentsList[];
                                     inpValue:string;})=> StudentsList[]|null;
  modalChapter          : boolean,
  setModalChapter       : React.Dispatch<React.SetStateAction<boolean>>;
  handleModalChapter    : ()=> void;
  selChapter            : ChapterType|null;
  setSelChapter         : React.Dispatch<React.SetStateAction<ChapterType|null>>;
  alphabetical          : <T extends {name:string}>(a:T, b:T)=> number;
  modalConfiguration    : boolean;
  setModalConfiguration : React.Dispatch<React.SetStateAction<boolean>>;
  handleModalConfiguration : ()=> void;
  validString        : (text:string)=> boolean;
  modalSection       : boolean;
  setModalSection    : React.Dispatch<React.SetStateAction<boolean>>;
  handleModalSection : ()=> void;
  selSection         : SectionType|null;
  setSelSection      : React.Dispatch<React.SetStateAction<SectionType|null>>;
  validDate          : boolean;
  setValidDate       : React.Dispatch<React.SetStateAction<boolean>>;
  shouldNavigate     : boolean;
   setShouldNavigate : React.Dispatch<React.SetStateAction<boolean>>;
  getFormattedDate   : (date: string) => string;
}