import { prisma } from '../../db/client.js';
import type { GuildMember } from 'discord.js';
export async function recordVerificationAttempt(guildId:string,userId:string,success:boolean){
 const since=new Date(Date.now()-10*60_000);const recent=await prisma.verificationAttempt.count({where:{guildId,userId,createdAt:{gte:since},success:false}});
 await prisma.verificationAttempt.create({data:{guildId,userId,success}});
 if(!success&&recent>=2)return {locked:true,remainingMs:10*60_000};
 return {locked:false,remainingMs:0};
}
export async function verifyMember(member:GuildMember,verifiedRoleId:string){
 const role=member.guild.roles.cache.get(verifiedRoleId);if(!role)throw new Error('No existe el rol verificado. Ejecuta /reparar.');
 await member.roles.add(role,'Verificación NOX CREW');
}
