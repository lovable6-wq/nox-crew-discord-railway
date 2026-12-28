import {prisma} from '../../db/client.js';
export async function createWeeklySummary(guildId:string,weekKey:string,content:unknown){return prisma.weeklySummary.upsert({where:{guildId_weekKey:{guildId,weekKey}},create:{guildId,weekKey,content:JSON.parse(JSON.stringify(content))},update:{content:JSON.parse(JSON.stringify(content))}});}
