export interface ChapterType {
    id       : number;
    name     : string;
    section ?: SectionType[]|null;
}

export interface CreateChapterType {
    name : Array<string>;
}


export interface SectionType {
    id         : number;
    chapter_id : number;
    name       : string;
    seen_date  ?: string | null;
}


export interface CreateSectionType {
    chapter_id : number;
    name: Array<string>;
}