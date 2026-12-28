import { PermissionFlagsBits, type GuildMember, type Interaction } from 'discord.js';
import { env, ownerIds } from '../config/env.js';
export function isOwner(member:GuildMember):boolean{return member.id===member.guild.ownerId||ownerIds.has(member.id)||member.roles.cache.has(env.OWNER_ROLE_ID);}
export function isAdmin(member:GuildMember):boolean{return isOwner(member)||member.permissions.has(PermissionFlagsBits.Administrator);}
export function isModerator(member:GuildMember):boolean{return isAdmin(member)||member.permissions.has(PermissionFlagsBits.ModerateMembers);}
export function canModerate(actor:GuildMember,target:GuildMember):boolean{return actor.id!==target.id&&actor.guild.ownerId!==target.id&&actor.roles.highest.comparePositionTo(target.roles.highest)>0;}
export function canMentionEveryone(member:GuildMember):boolean{return isAdmin(member)&&member.permissions.has(PermissionFlagsBits.MentionEveryone);}
export function interactionMember(i:Interaction):GuildMember|null{return i.inGuild()&&i.member&&'roles' in i.member?i.member as GuildMember:null;}
