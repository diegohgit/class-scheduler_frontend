export interface Student {
  id          : number;
  first_name:   string;
  last_name:    string|null;
  phone?:       string|null;
  email?:       string|null;
  birthdate?:   Date|""|null;
  level_id:     string|number;
  level:        {id : string|number; name: string};
  color_id:     string|number;
  color:        {id : string|number; name: string};
  progress?:    string|null;
  class_notes?: string|null;
  class_notes_date?: string|null;
}

//Export utility types for create or update.
export type CreateStudentDTO = Omit<Student, "id">;
export type UpdateStudentDTO = Partial<CreateStudentDTO>;


export type StudentsList = Pick<Student, 
  'id'|"first_name"|"last_name"|"level"|'class_notes'|'class_notes_date'
>


//Type used to load a student into a class.
export interface SelectedStudentType {
  id   : number;
  name : string;
  class_notes      ?: string | null;
  class_notes_date ?: string | null;
}