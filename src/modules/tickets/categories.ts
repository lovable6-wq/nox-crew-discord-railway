export const TICKET_CATEGORIES=[
 {key:'help',label:'Ayuda general',staffOnly:false},
 {key:'account',label:'Problema de cuenta',staffOnly:false},
 {key:'publication',label:'Problema con publicación',staffOnly:false},
 {key:'rewards',label:'Premios y puntos',staffOnly:false},
 {key:'booster',label:'Beneficios Booster',staffOnly:false},
 {key:'report',label:'Reportar usuario',staffOnly:false},
 {key:'appeal',label:'Apelación',staffOnly:true}
] as const;
export type TicketCategory=typeof TICKET_CATEGORIES[number]['key'];
export function ticketCategory(value:string):TicketCategory{const found=TICKET_CATEGORIES.find(x=>x.key===value);if(!found)throw new Error('Categoría de ticket no válida.');return found.key;}
