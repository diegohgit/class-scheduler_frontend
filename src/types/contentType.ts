export interface ChapterType {
    id   : number;
    name : string;
}

export interface SectionType {
    id         : number;
    chapter_id : number;
    name       : string;
}