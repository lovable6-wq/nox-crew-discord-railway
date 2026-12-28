import {ActionRowBuilder,ButtonBuilder,ButtonStyle} from 'discord.js';import {embed} from '../../utils/discord.js';
export function videoCard(author:string,url:string,description:string,id:string){return {embeds:[embed(`Video de ${author}`,`${description||'Sin descripción'}
[Ver en TikTok](${url})

Apoyos: 0`)],components:[new ActionRowBuilder<ButtonBuilder>().addComponents(new ButtonBuilder().setLabel('Abrir TikTok').setStyle(ButtonStyle.Link).setURL(url),new ButtonBuilder().setCustomId(`support:start:${id}`).setLabel('Apoyar').setStyle(ButtonStyle.Success),new ButtonBuilder().setCustomId(`video:report:${id}`).setLabel('Reportar').setStyle(ButtonStyle.Secondary))]};}
