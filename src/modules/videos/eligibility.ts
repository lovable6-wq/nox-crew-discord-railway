import {prisma} from '../../db/client.js';
export async function supportProgress(userId:string,required=2){const attempts=await prisma.supportAttempt.count({where:{userId,consumedAt:{not:null},startedAt:{gte:new Date(Date.now()-72*3600000)}}});return {confirmed:attempts,required,remaining:Math.max(0,required-attempts)};}
export async function availableSupportVideos(userId:string,guildId:string){return prisma.videoPost.findMany({where:{guildId,userId:{not:userId},createdAt:{gte:new Date(Date.now()-72*3600000)},status:'PUBLISHED'},orderBy:{createdAt:'desc'},take:50});}
