import {ActionRowBuilder,ButtonBuilder,ButtonStyle} from 'discord.js';
import {embed} from '../../utils/discord.js';
export const verifyEmbed=embed('Verificación','Bienvenido a NOX CREW. Pulsa **Verificarme** para completar una comprobación breve y desbloquear la comunidad.');
export const verifyRow=()=>new ActionRowBuilder<ButtonBuilder>().addComponents(new ButtonBuilder().setCustomId('verify:start').setLabel('Verificarme').setStyle(ButtonStyle.Primary));
