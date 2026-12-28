const joins:number[]=[];let active=false;
export function registerJoin(now=Date.now(),threshold=10,windowMs=10_000){joins.push(now);while(joins.length&&joins[0]!<now-windowMs)joins.shift();if(joins.length>=threshold)active=true;return {active,count:joins.length};}
export function clearRaid(){active=false;joins.length=0;}
export function raidActive(){return active;}
