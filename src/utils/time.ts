export function msUntil(target:Date,now=new Date()):number{return Math.max(0,target.getTime()-now.getTime());}
export function formatDuration(ms:number):string{const s=Math.ceil(ms/1000);const h=Math.floor(s/3600),m=Math.floor((s%3600)/60),r=s%60;return [h?`${h}h`:null,m?`${m}m`:null,`${r}s`].filter(Boolean).join(' ');}
