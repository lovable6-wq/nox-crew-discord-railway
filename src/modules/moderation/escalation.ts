export type Escalation={action:'NONE'|'TIMEOUT'|'KICK'|'BAN',durationMs?:number};
export function escalationFor(warns:number):Escalation{if(warns>=7)return {action:'BAN'};if(warns>=5)return {action:'KICK'};if(warns>=3)return {action:'TIMEOUT',durationMs:3600000};return {action:'NONE'};}
export function withinDailyBanLimit(count:number,limit=3){return count<limit;}
