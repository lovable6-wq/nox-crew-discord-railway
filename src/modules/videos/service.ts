import {prisma} from '../../db/client.js';import {LIMITS} from '../../config/constants.js';import {normalizeTikTokUrl} from '../../utils/tiktok.js';
export async function submitVideo(guildId:string,userId:string,url:string,description:string,cap:number){
 const valid=normalizeTikTokUrl(url);const now=new Date();
 return prisma.$transaction(async tx=>{
  const last=await tx.videoPost.findFirst({where:{guildId,userId},orderBy:{createdAt:'desc'}});
  if(last&&now.getTime()-last.createdAt.getTime()<LIMITS.videoCooldownMs)throw new Error('Espera 2 minutos antes de publicar otro video.');
  const windowStart=new Date(now.getTime()-LIMITS.videoWindowMs);const count=await tx.videoPost.count({where:{guildId,userId,createdAt:{gte:windowStart}}});
  if(count>=cap)throw new Error(`Ya alcanzaste tu cupo de ${cap} videos en 8 horas.`);
  return tx.videoPost.create({data:{guildId,userId,url:valid,description:description.slice(0,100),status:'PUBLISHED'}});
 });
}
export async function startSupport(videoId:string,userId:string){const video=await prisma.videoPost.findUnique({where:{id:videoId}});if(!video||video.userId===userId)throw new Error('No puedes apoyar tu propio video.');return prisma.supportAttempt.create({data:{videoId,userId,startedAt:new Date()}});}
export async function confirmSupport(attemptId:string,userId:string){return prisma.$transaction(async tx=>{const a=await tx.supportAttempt.findUnique({where:{id:attemptId},include:{video:true}});if(!a||a.userId!==userId||a.consumedAt)throw new Error('Este apoyo ya no está disponible.');const elapsed=Date.now()-a.startedAt.getTime();if(elapsed<LIMITS.proofMinWaitMs)throw new Error(`Espera ${Math.ceil((LIMITS.proofMinWaitMs-elapsed)/1000)} segundos.`);await tx.support.create({data:{videoId:a.videoId,userId}});return tx.supportAttempt.update({where:{id:attemptId},data:{consumedAt:new Date()}});});}
