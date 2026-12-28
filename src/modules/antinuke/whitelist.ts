import {prisma} from '../../db/client.js';
export async function addWhitelist(guildId:string,userId:string,ownerId:string,actorId:string){if(ownerId!==actorId)throw new Error('Solo el dueño del servidor puede modificar la whitelist.');return prisma.whitelist.upsert({where:{guildId_userId:{guildId,userId}},create:{guildId,userId,createdBy:actorId},update:{createdBy:actorId}});}
export async function isWhitelisted(guildId:string,userId:string){return Boolean(await prisma.whitelist.findUnique({where:{guildId_userId:{guildId,userId}}}));}
