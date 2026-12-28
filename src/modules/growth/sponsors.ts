import {prisma} from '../../db/client.js';
export async function pairSponsor(guildId:string,mentorId:string,noviceId:string){if(mentorId===noviceId)throw new Error('El padrino debe ser otra persona.');return prisma.sponsorPairing.create({data:{guildId,mentorId,noviceId,expiresAt:new Date(Date.now()+7*86400000)}});}
