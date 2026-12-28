import { EmbedBuilder } from 'discord.js';
import { BRAND,COLORS,FOOTER } from '../config/constants.js';
export function embed(title:string,description:string,color:number=COLORS.accent){return new EmbedBuilder().setColor(color).setTitle(`${BRAND} · ${title}`).setDescription(description).setFooter({text:FOOTER}).setTimestamp();}
export const safeMentions={parse:[] as never[],users:[] as string[],roles:[] as string[],repliedUser:false};
export function truncate(value:string,max:number):string{return value.length>max?`${value.slice(0,max-1)}…`:value;}
