import type { Classroom, CurrentUser, Post } from "./types";

export const currentUser: CurrentUser = {
    name: "Caro Giménez",
    initial: "C",
    role: "Maestra · Soles",
};

export const classroom: Classroom = {
    name: "Sala Soles",
    childrenCount: 12,
};

export const posts: Post[] = [
    {
        id: "post-achievement-1",
        type: "achievement",
        author: "Mateo",
        avatarInitial: "M",
        time: "14:20",
        publishedBy: "publicado por vos",
        audience: "Para: familia de Mateo",
        text: "¡Usó el orinal solito por primera vez! Estaba feliz de contárselo a todos. Un gran paso.",
        likes: 3,
        comments: 1,
    },
    {
        id: "post-activity-1",
        type: "activity",
        author: "Mateo",
        avatarInitial: "M",
        time: "09:40",
        publishedBy: "publicado por vos",
        audience: "Para: familia de Mateo",
        text: "Pintamos con témperas esta mañana. Mateo eligió el azul para todo y se concentró un montón mezclando colores.",
        photo: { alt: "Foto · pintando con témperas" },
        likes: 5,
        comments: 2,
    },
    {
        id: "post-announcement-1",
        type: "announcement",
        author: "Anuncio general",
        avatarInitial: "",
        time: "07:50",
        publishedBy: "publicado por vos",
        audience: "Para: toda la sala",
        text: "El viernes salimos al parque por la mañana. Recuerden mandar gorra y una botellita de agua.",
        likes: 8,
        comments: 0,
    },
];
