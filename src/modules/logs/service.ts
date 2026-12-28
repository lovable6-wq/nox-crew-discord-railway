import {prisma} from '../../db/client.js';
export async function audit(guildId:string,actorId:string|null,action:string,detail:unknown){await prisma.auditLog.create({data:{guildId,actorId,action,detail:JSON.parse(JSON.stringify(detail))}});}
