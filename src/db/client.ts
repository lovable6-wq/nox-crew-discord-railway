import { PrismaClient } from '@prisma/client';
import pino from 'pino';
const log=pino({name:'database'});
export const prisma=new PrismaClient({log:[{emit:'event',level:'error'}]});
prisma.$on('error',e=>log.error({message:e.message},'Error de Prisma'));
export async function connectDatabase():Promise<void>{
 let delay=1000; for(let attempt=1;attempt<=8;attempt++){
  try{await prisma.$connect();await prisma.$queryRaw`SELECT 1`;log.info({attempt},'PostgreSQL conectado');return;}
  catch(error){log.error({attempt,error},'No se pudo conectar a PostgreSQL');if(attempt===8)throw error;await new Promise(r=>setTimeout(r,delay));delay=Math.min(delay*2,30_000);}
 }
}
