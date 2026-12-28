const history=new Map<string,number[]>();
export function registerMessage(userId:string,now=Date.now(),limit=5,windowMs=5000){const list=history.get(userId)??[];list.push(now);while(list.length&&list[0]!<now-windowMs)list.shift();history.set(userId,list);return {flood:list.length>=limit,count:list.length};}
export function clearFloodState(userId:string){history.delete(userId);}
