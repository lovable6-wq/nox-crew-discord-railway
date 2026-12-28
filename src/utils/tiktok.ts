const patterns=[/^https?:\/\/(?:www\.)?tiktok\.com\/@[A-Za-z0-9._-]+\/video\/\d+(?:[/?#].*)?$/i,/^https?:\/\/(?:vm|vt)\.tiktok\.com\/[A-Za-z0-9]+\/?(?:[?#].*)?$/i];
export function isTikTokUrl(raw:string):boolean{try{const u=new URL(raw.trim());return ['https:','http:'].includes(u.protocol)&&patterns.some(p=>p.test(u.toString()));}catch{return false;}}
export function normalizeTikTokUrl(raw:string):string{const s=raw.trim();if(!isTikTokUrl(s))throw new Error('Enlace de TikTok no válido.');return s;}
