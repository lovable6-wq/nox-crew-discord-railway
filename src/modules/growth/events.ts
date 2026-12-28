import {prisma} from '../../db/client.js';
export async function remindEvent(guildId:string,eventId:string,userId:string){return prisma.eventReminder.upsert({where:{eventId_userId:{eventId,userId}},create:{guildId,eventId,userId},update:{}});}
export async function attendanceBonusAlreadyGranted(eventId:string,userId:string){return prisma.eventReminder.findUnique({where:{eventId_userId:{eventId,userId}}});}
