import {prisma} from '../../db/client.js';
export async function caseHistory(guildId:string,targetId:string,page=0,pageSize=10){if(page<0||pageSize<1||pageSize>25)throw new Error('Paginación no válida.');return prisma.modCase.findMany({where:{guildId,targetId},orderBy:{createdAt:'desc'},skip:page*pageSize,take:pageSize});}
export async function recordAction(input:{guildId:string,targetId:string,moderatorId:string,action:string,reason:string,durationMs?:number,evidence?:string}){return prisma.modCase.create({data:{...input}});}
