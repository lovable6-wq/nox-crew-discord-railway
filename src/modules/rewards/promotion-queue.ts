import {prisma} from '../../db/client.js';
export async function enqueuePromotion(rewardId:string,userId:string,videoUrl:string){
 const reward=await prisma.reward.findUnique({where:{id:rewardId}});
 if(!reward||reward.userId!==userId||!['AVAILABLE','QUEUED'].includes(reward.status))throw new Error('Promoción no disponible.');
 return prisma.reward.update({where:{id:rewardId},data:{status:'QUEUED',videoUrl,expiresAt:null}});
}
export async function nextPromotion(guildId:string){
 const now=new Date();const localHour=Number(new Intl.DateTimeFormat('en-US',{timeZone:'America/Mexico_City',hour:'2-digit',hourCycle:'h23'}).format(now));
 if(localHour<10||localHour>=22)return null;
 const today=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Mexico_City'}).format(now);
 const start=new Date(`${today}T00:00:00-06:00`);
 const sent=await prisma.reward.count({where:{guildId,status:'PUBLISHED',publishedAt:{gte:start}}});if(sent>=3)return null;
 const last=await prisma.reward.findFirst({where:{guildId,status:'PUBLISHED'},orderBy:{publishedAt:'desc'}});
 if(last?.publishedAt&&now.getTime()-last.publishedAt.getTime()<3*3600000)return null;
 return prisma.reward.findFirst({where:{guildId,status:'QUEUED'},orderBy:{createdAt:'asc'}});
}
