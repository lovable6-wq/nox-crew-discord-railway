import {prisma} from '../../db/client.js';
const risky=new Set(['CHANNEL_DELETE','ROLE_DELETE','GUILD_BAN_ADD','WEBHOOK_CREATE','BOT_ADD']);
export async function recordAuditSignal(guildId:string,executorId:string,action:string,detail:string){const flagged=risky.has(action);await prisma.securityEvent.create({data:{guildId,executorId,action,detail,severity:flagged?'HIGH':'INFO',status:'REVIEW'}});return {flagged,action,requiresHumanReview:true};}
