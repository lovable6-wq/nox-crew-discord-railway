import {ChannelType,PermissionFlagsBits, type Guild} from 'discord.js';import {CHANNELS,ROLE_NAMES} from '../config/constants.js';import {SerialQueue} from '../utils/queue.js';import {prisma} from '../db/client.js';
const queue=new SerialQueue(350);
export async function autoSetup(guild:Guild){const report={created:[] as string[],existing:[] as string[],errors:[] as string[]};
 for(const item of CHANNELS){try{await queue.run(async()=>{let ch=guild.channels.cache.find(c=>c.name===item.name);if(!ch)ch=await guild.channels.create({name:item.name,type:ChannelType.GuildText,reason:'Auto-setup NOX CREW'});report[ch.name===item.name?'existing':'created'].push(item.name);if(item.key==='submit'&&ch.isTextBased()&&'setRateLimitPerUser' in ch)await ch.setRateLimitPerUser(120);});}catch(e){report.errors.push(`${item.name}: ${String(e)}`);}}
 for(const name of ROLE_NAMES){try{await queue.run(async()=>{if(!guild.roles.cache.some(r=>r.name===name))await guild.roles.create({name,mentionable:name==='ᴄʀᴇᴄᴇᴅᴏʀᴇs',reason:'Auto-setup NOX CREW'});});}catch(e){report.errors.push(`${name}: ${String(e)}`);}}
 const verified=guild.roles.cache.find(r=>r.name==='ᴠᴇʀɪꜰɪᴄᴀᴅᴏ');const verify=guild.channels.cache.find(c=>c.name===CHANNELS[0].name);const info=guild.channels.cache.find(c=>c.name===CHANNELS[1].name);
 if(verified){for(const c of guild.channels.cache.filter(c=>c.isTextBased())){try{if(c.id===verify?.id||c.id===info?.id)continue;await c.permissionOverwrites.edit(guild.roles.everyone,{ViewChannel:false});await c.permissionOverwrites.edit(verified,{ViewChannel:true});}catch(e){report.errors.push(`Permisos ${c.name}: ${String(e)}`);}}}
 await prisma.guildConfig.upsert({where:{guildId:guild.id},create:{guildId:guild.id,setupReport:report},update:{setupReport:report}});return report;
}
