import {prisma} from '../../db/client.js';
export async function grantWeeklyBoosterRewards(guildId:string,userId:string,weekKey:string,count=2){
 return prisma.$transaction(async tx=>{
  const existing=await tx.reward.count({where:{guildId,userId,origin:'BOOSTER',weekKey}});
  if(existing>0)return [];
  const rewards=[];
  for(let i=0;i<count;i++)rewards.push(await tx.reward.create({data:{guildId,userId,origin:'BOOSTER',weekKey,status:'AVAILABLE',expiresAt:new Date(Date.now()+7*86400000)}}));
  return rewards;
 });
}
export async function revokeUnusedBoosterRewards(guildId:string,userId:string){return prisma.reward.updateMany({where:{guildId,userId,origin:'BOOSTER',status:'AVAILABLE'},data:{status:'REVOKED'}});}
