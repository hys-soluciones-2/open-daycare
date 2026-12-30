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

export type ParentStatus = "active" | "pending";

export interface Parent {
    id: string;
    name: string; // "Lucía Fernández"
    initial: string; // "L"
    avatarColor: string; // "#C9B6E8"
    relationLabel: string; // visible: "Mamá · activa" / "Papá · invitación enviada"
    status: ParentStatus; // badge "ACTIVA" o "PENDIENTE"
}

export interface Invitation {
    code: string; // "7K4P9" — default value of the code input
    email: string; // "lucia.fernandez@gmail.com"
    childName: string; // "Mateo" (visible: "Mateo · Sala Soles")
    room: string; // "Soles"
    initial: string; // "M"
    avatarColor: string; // "#A9D9E8"
    avatarTextColor: string; // "#1F7A93"
}

export interface Child {
    id: string; // slug of the URL: "mateo-fernandez"
    name: string; // "Mateo Fernández"
    initial: string; // "M"
    age: string; // "3 años"
    room: string; // "Soles"
    avatarColor: string; // "#A9D9E8"
    avatarTextColor: string; // "#1F7A93"
    parentsSummary: string; // visible: "2 padres vinculados" / "sin padres vinculados"
    allergyTag?: string; // card badge: "MANÍ" / "LACTOSA"
    needsParentLink?: boolean; // shows the "VINCULAR" badge
    birthday: string; // "12 mar 2022"
    admission: string; // "feb 2025"
    allergiesNote?: string; // allergy alert text
    parents: Parent[]; // coherent with parentsSummary
}
