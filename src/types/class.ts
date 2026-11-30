import { DayType } from "./timeType";

//This type is used to manage classes in the modal.
export interface Class {
  id         : number;
  student_id : number;
  first_name : string;
  last_name  : string;
  starts     : string;
  ends       : string;
  color      ?: string;
  days       : DayType[];
  class_notes      ?: string|null;
  class_notes_date ?: string|null;
  delete_id ?: number|null;
}

//Create Type
export type CreateClassType = Omit<Class, 'id'>;

//Update Type (all properties are optional)
//export type UpdateClassType = Partial<CreateClassType>;

//Delete Type
export type DeleteClassType = Pick<Class, 'id'>;

//Interface used to send PUT or POST requests.
export interface ClassPayloadType {
  id          ?: number | null;
  student_id  : number;
  days_ids    : number[];
  starts      : string;
  ends        : string;
  class_notes ?: string|undefined;
  delete_id   ?: number | null;
};
