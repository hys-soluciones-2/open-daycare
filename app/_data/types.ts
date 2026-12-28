export type PostType = "achievement" | "activity" | "announcement";

export interface Post {
    id: string;
    type: PostType;
    author: string; // visible text, e.g. "Mateo" or "Anuncio general"
    avatarInitial: string; // "M" — empty when the post shows an icon instead (announcement)
    time: string; // "14:20"
    publishedBy: string; // visible text, e.g. "publicado por vos"
    audience: string; // visible text, e.g. "Para: familia de Mateo"
    text: string;
    photo?: { alt: string }; // only activity posts with an image
    likes: number;
    comments: number;
}

export interface CurrentUser {
    name: string; // "Caro Giménez"
    initial: string; // "C"
    role: string; // "Maestra · Soles"
}

export interface Classroom {
    name: string; // "Sala Soles"
    childrenCount: number; // 12
}
