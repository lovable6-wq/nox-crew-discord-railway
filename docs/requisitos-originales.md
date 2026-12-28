# PROMPT TÉCNICO · BOT 𝐍𝐎𝐗 𝐂𝐑𝐄𝐖 · DISCORD + RAILWAY

INSTRUCCIÓN DE INICIO: lee todo el documento antes de programar. Se construye por fases (secciones 28 y 44). Empieza solo por la Fase 1 y espera a que escriba "continuar".

Actúa como ingeniero senior de bots de Discord. Construye desde cero un bot profesional, seguro y escalable para la comunidad de TikTok "𝐍𝐎𝐗 𝐂𝐑𝐄𝐖", listo para producción en Railway. Entrega un proyecto completo y funcional. No dejes funciones simuladas, botones sin acción, TODOs, código de ejemplo ni partes "por implementar". Si algo no es posible en Discord, implementa la mejor alternativa real y explícala en el README.

==================================================
0. DATOS FIJOS DEL SERVIDOR
==================================================
- GUILD_ID: 1587227801264726029
- OWNER_ROLE_ID: 1587228112741994668
- Comunidad: 𝐍𝐎𝐗 𝐂𝐑𝐄𝐖
- Idioma: español
- Zona horaria: America/Mexico_City

==================================================
1. OBJETIVO
==================================================
Una comunidad donde creadores de TikTok se apoyan de forma organizada. Los miembros suben videos con cooldown y límites, avisan a quienes activaron el rol opcional, se apoyan, envían pruebas, ganan puntos y los mejores ganan promociones con @everyone que publica el bot.
Todo se configura solo al encender y se maneja desde paneles con botones, con muy pocos comandos. Incluye moderación y seguridad comparables a Dyno, Carl-bot, Wick y MEE6.

==================================================
2. REGLAS NO NEGOCIABLES
==================================================
1. Nunca guardar tokens ni secretos en el código ni en GitHub.
2. El setup es idempotente: nunca duplica ni borra canales, roles o mensajes que no creó.
3. Solo el dueño del server, el rol Owner y el rol Admin pueden usar @everyone y @here.
4. Los permisos se validan por ID y permisos reales de Discord, nunca por nombre de rol.
5. Todo mensaje usa allowedMentions explícito. Por defecto no menciona a nadie.
6. Botones y menús siguen funcionando después de reiniciar.
7. Toda acción de moderación y configuración queda registrada.
8. Los usuarios nuevos solo ven verificación (y reglas) hasta verificarse.
9. Se puede subir el mismo video varias veces; solo lo limitan cooldown, cupo y apoyos requeridos.
10. Ningún usuario normal recibe permisos peligrosos por verificación, premio o nivel.

==================================================
3. STACK TÉCNICO
==================================================
Node.js 22 LTS o LTS vigente compatible, TypeScript estricto, discord.js v14, PostgreSQL con Prisma, node-cron, pino (logs JSON), zod (variables, formularios y configuración), sharp (imágenes), servidor HTTP nativo o fastify, vitest, ESLint y Prettier.

==================================================
4. ESTRUCTURA DE CARPETAS
==================================================
/src
  index.ts            arranque, cliente, health check, apagado limpio
  config/env.ts       variables validadas
  config/constants.ts colores, textos, límites
  setup/              auto-setup de roles, canales, permisos y paneles
  panels/             embeds y botones
  interactions/       router por customId
  commands/           slash commands mínimos
  modules/            verify, videos, proofs, rewards, growth, moderation, automod, antiraid, antinuke, tickets, logs, backups
  jobs/               ranking, rondas, caducidades, backups
  db/                 cliente Prisma y repositorios
  utils/              permisos, tiempo, colas, rate limit, formato
/prisma               schema.prisma y migrations/
/tests
railway.json, package.json, tsconfig.json, .env.example, .gitignore, README.md

==================================================
5. RAILWAY
==================================================
- Deploy automático desde GitHub en cada push a main.
- railway.json:
{
  "$schema": "https://railway.com/railway.schema.json",
  "build": { "builder": "RAILPACK", "buildCommand": "npm ci && npm run build" },
  "deploy": {
    "preDeployCommand": "npx prisma migrate deploy",
    "startCommand": "npm run start",
    "healthcheckPath": "/health",
    "healthcheckTimeout": 120,
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10,
    "numReplicas": 1
  }
}
- package.json: "engines": { "node": ">=22" }; scripts build, start, dev, migrate, register, test, lint.
- HTTP en process.env.PORT. GET /health: 200 si Discord y BD responden; si no, 503. GET /status: uptime, ping, versión y número de servidores.
- PostgreSQL como servicio de Railway, DATABASE_URL=${{Postgres.DATABASE_URL}}, pool máximo 10, reintentos con backoff al iniciar.
- Una sola réplica.
- Apagado limpio con SIGTERM y SIGINT: deja de aceptar interacciones, termina tareas, cierra Discord, HTTP y Prisma.
- unhandledRejection y uncaughtException: log con stack y salida con código 1.
- Logs JSON con nivel, módulo, evento, guildId, userId y duración.
- Nada persistente en disco local; todo en PostgreSQL.
- Registrar slash commands solo si cambiaron (hash en BD).
Variables (validadas con zod; si falta una, mensaje claro y salida):
DISCORD_TOKEN=   (secreta, solo en Railway)
CLIENT_ID=
DATABASE_URL=${{Postgres.DATABASE_URL}}
GUILD_ID=1587227801264726029
OWNER_ROLE_ID=1587228112741994668
TZ=America/Mexico_City
LOG_LEVEL=info
NODE_ENV=production

==================================================
6. AUTO-SETUP
==================================================
Al conectarse, en GUILD_ID:
1. Comprueba que tiene Administrador y que su rol está sobre los que gestiona. Si no, avisa en logs y por DM al dueño.
2. Lee GuildConfig.
3. Busca cada recurso por ID guardado y después por nombre exacto.
4. Crea solo lo que falta y actualiza permisos.
5. Publica o edita los paneles; nunca los repite.
6. Configura AutoMod nativo.
7. Quita "Mention Everyone" a todos los roles salvo Owner y Admin.
8. Guarda los IDs.
9. Envía resumen a logs: creados, reparados, sin cambios. Al final escribe "Setup completado".
Usa cola con pausas. Si un paso falla, continúa y reporta. Botón "Reparar servidor" en NOX CONTROL.

==================================================
7. IDENTIDAD VISUAL
==================================================
- Embed #0B0B0D, acento #C0C0C0, éxito #2ECC71, error #E74C3C, aviso #F1C40F.
- Títulos estilizados (𝐍𝐎𝐗 𝐂𝐑𝐄𝐖 · ᴘᴀɴᴇʟ) y texto normal.
- Máximo un emoji por botón; principal Primary, resto Secondary.
- Pie: "𝐍𝐎𝐗 𝐂𝐑𝐄𝐖 · sistema automático".
- Respuestas efímeras para lo personal. Textos cortos y errores con solución ("Espera 1:32 para subir otro video").

==================================================
8. CANALES (POCOS Y DECORADOS)
==================================================
Crear exactamente estos 13 canales. Las funciones extra usan hilos, botones o eventos, no canales nuevos.
🖤 ── ɪɴɪᴄɪᴏ
  🔐・ᴠᴇʀɪꜰɪᴄᴀʀ     solo no verificados
  📜・ɪɴꜰᴏ           bienvenida, reglas, tutoriales y preguntas frecuentes (solo lectura)
  📢・ᴀɴᴜɴᴄɪᴏs       solo bot y admins
💬 ── ᴄᴏᴍᴜɴɪᴅᴀᴅ
  💬・ᴄʜᴀᴛ           chat, feedback y laboratorio de ganchos en hilos
🎬 ── ᴛɪᴋᴛᴏᴋ
  📤・sᴜʙɪʀ          links (slowmode 120 s)
  🎞️・ᴠɪᴅᴇᴏs         solo bot
  ⭐・ᴅᴇsᴛᴀᴄᴀᴅᴏs     ranking, ganadores y promociones especiales
🧭 ── ᴄᴇɴᴛʀᴏ
  ✨・ᴘᴀɴᴇʟ          panel del miembro e hilos privados de pruebas
  🎫・ᴀʏᴜᴅᴀ          tickets
💎 ── ʙᴏᴏsᴛᴇʀs
  💎・ʙᴏᴏsᴛᴇʀs       beneficios y avisos exclusivos
🛡️ ── sᴛᴀꜰꜰ (oculta)
  🎛️・ᴄᴏɴᴛʀᴏʟ        NOX CONTROL y tickets del staff
  📋・ʟᴏɢs           registros generales
  🚨・sᴇɢᴜʀɪᴅᴀᴅ      moderación, AutoMod, anti-raid y anti-nuke
En las demás secciones: reglas = info; top = destacados; pruebas = hilos del panel; tickets = ayuda; mod-logs = seguridad; laboratorio = hilo del chat.

==================================================
9. ROLES Y JERARQUÍA
==================================================
De arriba abajo: Owner y dueño; rol del bot (Administrador); ᴀᴅᴍɪɴ; ᴍᴏᴅ; ʙᴏᴏsᴛᴇʀ (automático); ᴛᴏᴘ ᴄʀᴇᴄᴇᴅᴏʀ (7 días); ᴇʟɪᴛᴇ, ᴘʀᴏ, ᴀᴄᴛɪᴠᴏ, ɴᴏᴠᴀᴛᴏ; ᴄʀᴇᴄᴇᴅᴏʀᴇs (opcional, mencionable solo por el bot); nichos gaming, humor, baile, edits, lifestyle; ᴠᴇʀɪꜰɪᴄᴀᴅᴏ; @everyone.
El rol booster gestionado por Discord no se puede asignar manualmente: detecta el boost con premiumSince.
Permisos:
- No verificado: ve verificar y reglas.
- Verificado: ve todo menos STAFF; verificar queda oculto.
- Mod: warn, timeout, kick, ban con límite diario, purge, lock. Sin configuración, anti-nuke, backups ni whitelist.
- Admin: todo NOX CONTROL salvo lo exclusivo del Owner; puede usar @everyone.
- Owner: control total.
- Nadie sanciona a alguien con rol igual o superior.

==================================================
10. MENCIONES @everyone Y @here
==================================================
- Solo dueño, Owner y Admin. El setup quita el permiso a los demás roles y overwrites.
- Si alguien no autorizado intenta mencionarlas: borrar, aviso privado, registro en mod-logs y warn.
- Abuso de menciones de rol: timeout.
- Anuncios con @everyone: vista previa y confirmación.
- Los premios los publica el bot, nunca el usuario.
- ᴄʀᴇᴄᴇᴅᴏʀᴇs: allowedMentions: { roles: [CRECEDORES_ID] }.

==================================================
11. VERIFICACIÓN
==================================================
1. El nuevo ve verificar con embed de bienvenida y botón "Verificarme".
2. Captcha efímero: "Pulsa el emoji 🌙" entre 4 botones en orden aleatorio.
3. Si acierta: rol verificado y DM con 3 pasos (reglas, activar Crecedores, primer video).
4. 3 fallos: bloqueo de 10 minutos y registro.
5. Revisión manual (Aprobar / Rechazar / Expulsar) para cuentas de menos de 3 días, sin avatar con nombre sospechoso o con anti-raid activo.
Expulsión opcional a las 24 h sin verificar. Registrar usuario, resultado, intentos y hora.

==================================================
12. VIDEOS TIKTOK
==================================================
Entrada: link en ・sᴜʙɪʀ o botón "Subir video" (modal con link y descripción opcional de 100 caracteres).
Validación: https://www.tiktok.com/@usuario/video/ID, https://tiktok.com/..., https://vm.tiktok.com/..., https://vt.tiktok.com/... Lo demás se borra con aviso. Como un mensaje normal no admite respuesta efímera, avisa por DM o con un mensaje temporal.
Límites configurables y en BD:
- Cooldown 2 minutos.
- 4 videos por ventana deslizante de 8 h; Booster y Top Crecedor 6; Élite 5 (se aplica el mayor).
- Requisito de apoyos de la sección 26.
Publicación en ・ᴠɪᴅᴇᴏs:
- Borra el original. Contenido "<@&CRECEDORES_ID> nuevo video de <@userId>", allowedMentions: { roles: [CRECEDORES_ID], users: [userId] }.
- Embed: autor, link, descripción, fecha, número de video del día y nivel.
- Botones: "Abrir TikTok" (link), "Apoyar" (sección 26), "Reportar" (modal a mod-logs).
- Contador de apoyos editado con debounce.
- Efímero o DM al autor: "Video publicado · te quedan X · se reinicia en Xh Xm".
- Si el rol Crecedores falta o no es mencionable, repararlo antes.

==================================================
13. PRUEBAS, PUNTOS Y PREMIOS
==================================================
Pruebas:
- "Enviar prueba": modal con link y tipo (like, guardar, comentario, seguir, compartir); después se adjunta captura en un hilo privado temporal (5 minutos).
- No video propio ni prueba repetida. Cola en NOX CONTROL: Aprobar / Rechazar / Ver captura.
Puntos: like 1, guardar 2, comentario 3, seguir 3, compartir 4. Tope 40 al día. +5 por 7 días seguidos. Todo en PointsLedger con motivo y aprobador.
Ranking: lunes 00:00 top 10 semanal en ・ᴛᴏᴘ (conserva historial); top del mes el último día.
Premios:
- Top 3 semanal: rol Top Crecedor 7 días y 1 promoción @everyone.
- DM "Ganaste una promoción con @everyone 🏆" con botón "Elegir video".
- El bot publica en ・ᴀɴᴜɴᴄɪᴏs con allowedMentions: { parse: ["everyone"] }, respetando la cola de la sección 45.
- Caduca a los 7 días, aviso 24 h antes. Si falla el DM, canal privado temporal.
- Admin y Owner pueden dar o quitar premios.

==================================================
14. CRECIMIENTO Y COMUNIDAD
==================================================
Activable desde NOX CONTROL:
- Rondas de apoyo 3 veces al día; durante 30 minutos valen doble (respetando el tope diario).
- Rachas con insignia. Niveles Novato, Activo, Pro, Élite.
- Escuadras semanales de 5 con hilo privado y bonus.
- Ruleta diaria de 3 miembros con doble puntos por seguir.
- Nuevos destacados 48 h. Reto semanal (sección 30).
- Roles de nicho. "Busco colab" (sección 34). Tips diarios.
- Invitaciones: +1 video por cada 5 invitados válidos (sección 40).
- Boosters: cupo extra, prioridad en rondas, mención y canal exclusivo opcional.
- Perfil con @ de TikTok.

==================================================
15. MODERACIÓN
==================================================
Acciones: warn, unwarn, timeout, untimeout, kick, ban, tempban, softban, unban, massban (Admin, con confirmación), purge (cantidad, usuario, bots, links, imágenes, texto, embeds), slowmode, lock, unlock, lockdown, nick, roles y roles temporales, note, userinfo, serverinfo, historial.
Casos numerados con usuario, moderador, acción, motivo, duración, pruebas y fecha; editar, borrar (Admin) y paginar.
Escalado configurable: 3 warns timeout 1 h, 5 kick, 7 ban.
Acciones temporales en BD y reanudadas tras reinicios.
DM al sancionado con botón "Apelar". Límite diario de bans por mod con aviso al Owner.
Slash commands, "Buscar usuario" en NOX CONTROL y menú contextual: Warn, Timeout, Reportar mensaje.

==================================================
16. AUTOMOD Y LOGS
==================================================
AutoMod nativo: palabras prohibidas editables, spam de menciones y spam.
AutoMod propio (on/off, acción y exenciones): invitaciones; links no permitidos; flood 5 mensajes en 5 s (timeout 5 min); repetidos; más de 5 menciones; mayúsculas sobre 70 % en más de 10 caracteres; más de 10 emojis; zalgo, invisibles y texto invertido; acortadores y phishing.
・ʟᴏɢs: mensajes editados y borrados, borrados masivos, entradas y salidas (edad de cuenta), nick, roles, avatar, canales, invitaciones y voz.
・ᴍᴏᴅ-ʟᴏɢs: casos, AutoMod, anti-raid, anti-nuke e intentos de @everyone.

==================================================
17. ANTI-RAID Y ANTI-NUKE
==================================================
Anti-raid: 10 ingresos en 10 s (configurable) activa emergencia: pausa verificación, sube nivel de verificación, slowmode, pausa invitaciones si es posible y alerta con botón para desactivar. Detecta cuentas nuevas, nombres similares y sin avatar; revisión manual con acción masiva.
Anti-nuke con audit logs: borrado o creación masiva de canales o roles, bans o kicks masivos, webhooks, bots añadidos, permisos peligrosos y cambios del servidor. Quita los roles que se puedan al responsable (no dueño ni whitelist), elimina lo no autorizado, revierte permisos, recrea desde backup y avisa. Lo recreado tiene IDs nuevos y no recupera mensajes: explícalo en el README.
Whitelist solo del Owner.
Backups diarios y manuales de roles, canales, permisos y configuración; restauración selectiva solo Owner con doble confirmación. Acciones graves dudosas pasan a revisión humana.

==================================================
18. TICKETS
==================================================
Menú: Ayuda general, Problema con video, Premios y puntos, Reportar usuario, Apelación, Hablar con admin. Modal y canal ᴛ-usuario-0001 privado (Apelación y Admin solo Admins).
Botones: Atender, Cerrar (motivo), Reabrir, Transcripción, Añadir usuario. Un ticket abierto por usuario. Cierre a las 48 h sin actividad con aviso a las 24 h. Transcripción HTML en logs, DM y BD. Valoración de 1 a 5.
Un usuario baneado no puede pulsar botones en el servidor: la apelación desde ban se hace por DM con un modal que el bot envía a mod-logs.

==================================================
19. PANELES (POCOS BOTONES)
==================================================
Reglas: máximo 5 botones por panel, una acción por botón, texto de 3 líneas como máximo, "← Volver" en cada pantalla y confirmación antes de acciones sensibles. Ayuda explica cada función con un ejemplo. Si una pantalla caduca, el panel fijo la vuelve a abrir.
Panel del miembro: Subir video · Mi perfil · Tienda · Participar · Ayuda.
- Mi perfil: puntos, saldo, nivel, racha, cupo, promociones, historial y menú para roles, avisos, nichos y @ de TikTok.
- Participar: menú con retos, enviar prueba, colabs, eventos, duelos, cadenas y sugerencias.
- Booster: el canal boosters tiene dos botones: Mis beneficios · Pedir promoción.
Tarjeta de video: Abrir TikTok · Apoyar · Reportar.
NOX CONTROL: un resumen (estado, BD, miembros, videos, pendientes, tickets, boosters, alertas, última sincronización), un solo menú desplegable y el botón Emergencia. Grupos del menú: Comunidad (miembros, verificación, roles), Contenido (videos, promociones, boosters, recompensas), Soporte (tickets, anuncios, tutoriales), Seguridad (anti-raid, logs, diagnóstico) y Ajustes (canales, roles, límites, módulos, integraciones, estadísticas, reparar).
customId "modulo:accion:param" con router central.

==================================================
20. COMANDOS
==================================================
/panel, /perfil, /ticket, /setup (Owner), /reparar (Admin) y los de moderación.

==================================================
21. BASE DE DATOS
==================================================
GuildConfig, Member, VideoPost, Support (único por video y usuario), Proof, PointsLedger, WeeklyRanking, Reward, ModCase, TempAction, Ticket, Backup, Whitelist, AuditLog, más los modelos de las secciones siguientes. Índices en userId, guildId, createdAt, estado y expiresAt. Transacciones en puntos, premios y cupos. Fechas en UTC.

==================================================
22. RENDIMIENTO
==================================================
Intents: Guilds, GuildMembers, GuildMessages, MessageContent, GuildModeration, GuildWebhooks, GuildInvites, GuildVoiceStates, AutoModerationExecution, AutoModerationConfiguration, DirectMessages, GuildScheduledEvents. Activa los privilegiados en el portal. Partials Message, Channel, GuildMember. Caché limitada, colas, debounce, deferReply antes de 3 s y rate limit de botones. Diseñado para 100.000 miembros.

==================================================
23. ERRORES
==================================================
Try/catch con respuesta amable y log con stack; explicar permisos faltantes; reparar recursos borrados; backoff en BD y API; reconexión del gateway.

==================================================
24. PRUEBAS Y ACEPTACIÓN
==================================================
Vitest: links, cooldown, ventana de 8 h, cupos, tope de puntos, niveles, permisos de @everyone y jerarquía.
Terminado solo si: la verificación controla el acceso; subir video menciona a Crecedores; el mismo video se puede repetir tras el cooldown; un usuario normal no puede hacer @everyone; el top 3 recibe premio; los tickets generan transcripción; el anti-raid se activa en simulación; los botones funcionan tras reiniciar; /health responde 200.

==================================================
25. ENTREGA
==================================================
Código completo comentado en español, railway.json, package.json, tsconfig.json, schema y migraciones, .env.example, .gitignore, README (crear bot, intents, invitar, GitHub, Railway con PostgreSQL, variables, desplegar, comprobar "Setup completado"), guía del staff y ZIP final.

==================================================
26. APOYAR PARA PUBLICAR
==================================================
- Antes de subir un video, el miembro debe haber confirmado 2 apoyos a videos de otros desde su última publicación. Número configurable y función activable desde NOX CONTROL → Videos.
- Arranque: si no hay suficientes videos ajenos sin apoyar (publicados en las últimas 72 h), se exigen solo los disponibles (puede ser 0). Nunca se bloquea a alguien sin forma de cumplir.
- Los botones de link de Discord no avisan al bot. Por eso "Ya apoyé" se reemplaza por dos pasos:
  1. "Apoyar": respuesta efímera con el link y el botón "Confirmar apoyo"; se guarda la hora de inicio en la BD.
  2. "Confirmar apoyo": solo vale si pasaron al menos 30 s (configurable); si no, indica cuánto falta.
- No cuentan los videos propios ni un video ya apoyado. Cada apoyo sirve para desbloquear una sola vez (marcarlo como consumido dentro de una transacción).
- Si el video se rechaza por cooldown o cupo, los apoyos no se consumen.
- El panel "Mi perfil" y el aviso de error muestran el progreso: "Apoyos 1/2".
- Este sistema mide intención, no demuestra que hubo like: dilo en el README.

==================================================
27. ANTITRAMPAS
==================================================
- Capturas: guardar SHA-256 y hash perceptual (con sharp) de cada imagen. Si es igual o muy parecida a otra, de cualquier usuario, marcar la prueba como "sospechosa" y mostrar ambas en la cola.
- Rechazar archivos que no sean PNG, JPG o WEBP, o que superen 8 MB.
- Señales de revisión: más de 10 confirmaciones en 10 minutos, parejas que casi solo se apoyan entre sí, 3 pruebas rechazadas en 7 días, cuentas invitadas nuevas sin actividad.
- Un mismo @ de TikTok no puede estar en dos miembros.
- Las señales solo alertan en mod-logs con botones Revisar / Descartar. Nunca sancionan solas.
- El staff puede revertir puntos con un movimiento negativo en PointsLedger (sin borrar historial).
- BD: añadir SupportAttempt, FraudFlag y los campos imageSha256, imagePHash y consumedAt, con índices.
- Pruebas vitest: desbloqueo, caso de arranque, doble clic simultáneo, tiempo mínimo y capturas duplicadas.

==================================================
28. FORMA DE TRABAJO: POR FASES
==================================================
Construye todo lo anterior en este orden. Las secciones 26 y 27 prevalecen si contradicen a las anteriores.
- Fase 1: estructura, variables, Prisma, health check, Railway, auto-setup, roles, canales y verificación.
- Fase 2: videos, apoyar para publicar, pruebas, antitrampas, puntos, ranking y premios.
- Fase 3: moderación, casos, AutoMod, logs y menciones.
- Fase 4: anti-raid, anti-nuke, backups y tickets.
- Fase 5: crecimiento, resto de paneles, pruebas finales, README, guía del staff y ZIP.

Reglas de cada fase:
1. Entrega archivos completos con su ruta, sin fragmentos ni "el resto sigue igual".
2. Al terminar la fase, el proyecto debe compilar, pasar las pruebas y poder desplegarse en Railway.
3. No muestres botones de fases futuras.
4. Ejecuta build, lint y test si tu entorno lo permite; si no, dilo claramente.
5. Termina con: qué se hizo, cómo probarlo en Discord y qué falta. Luego espera a que escriba "continuar".
6. Antes de usar una función de discord.js o de Discord, comprueba que exista en la versión instalada.

==================================================
29. CRECIMIENTO VIRAL: PRINCIPIOS
==================================================
Lo viral no se puede garantizar. El objetivo del bot es que los miembros creen mejores videos, publiquen con constancia, colaboren y tengan motivos para invitar a otros. Reglas para todas las funciones de abajo:
- Premiar creatividad, ayuda y constancia antes que la cantidad de likes.
- No comprar ni automatizar likes, follows, vistas o comentarios. El bot nunca actúa sobre cuentas de TikTok.
- TikTok prohíbe la interacción artificial: muestra este aviso en ・ʀᴇɢʟᴀs.
- Cada función se activa o desactiva desde NOX CONTROL → Crecimiento y guarda su configuración en la BD.
- Toda función nueva reutiliza permisos, allowedMentions, registros, puntos y botones persistentes ya definidos.
- Ninguna función nueva usa @everyone de forma automática, salvo los premios ya descritos.
- Los avisos usan roles opcionales. Máximo 3 avisos por día en total para no cansar.

==================================================
30. RETO SEMANAL #NoxCrew
==================================================
Qué es: cada lunes hay un tema común para que todos graben (por ejemplo "antes y después" o "mi peor toma").
Por qué ayuda: resuelve el "no sé qué subir" y hace que la comunidad sea reconocible.
Cómo funciona:
1. El staff carga una lista de temas desde un modal: título, explicación, ejemplo, hashtag y fecha.
2. El lunes a las 12:00 el bot publica el tema y abre un hilo de ideas.
3. El botón "Participar" pide el link del video.
4. El viernes se abre la votación: un voto por persona, sin votarse a sí mismo, editable hasta el cierre.
5. El domingo se anuncia al ganador, que recibe puntos e insignia.
Antitrampas: solo votan miembros verificados con más de 3 días. El empate se resuelve con el staff.
Datos: Challenge, ChallengeEntry, ChallengeVote (único por reto y usuario).
Medir: participantes por semana y cuántos repiten.

==================================================
31. CADENA CREATIVA
==================================================
Qué es: una historia o formato que continúa de creador en creador.
Cómo funciona: alguien publica la parte 1 y nomina a otro miembro que haya activado "Acepto nominaciones". Tiene 48 h para subir la parte 2. Si no responde, el turno queda libre y cualquiera puede tomarlo. El bot muestra la cadena en orden con todos los links.
Reglas: máximo una cadena activa por persona, sin castigo por rechazar, botón "Reportar" en cada parte.
Datos: Chain, ChainPart, con estado y expiresAt.
Medir: longitud media de las cadenas.

==================================================
32. DUELOS DE CREADORES
==================================================
Qué es: dos voluntarios hacen un video sobre el mismo tema.
Cómo funciona: botón "Quiero un duelo". El bot empareja niveles parecidos, da 72 h y abre una votación de 24 h sin mostrar el conteo hasta el final. Ambos ganan puntos por participar y el ganador una insignia.
Reglas: nadie entra sin aceptar; si uno no entrega, el duelo se anula sin burlas; se vota creatividad, no seguidores.

==================================================
33. LABORATORIO DE GANCHOS
==================================================
Qué es: un lugar para mejorar los primeros 3 segundos antes o después de publicar.
Cómo funciona: canal de foro ・ʟᴀʙᴏʀᴀᴛᴏʀɪᴏ. Se publica el video o el guion con la pregunta concreta. Quien responde completa un modal: qué funciona, qué cambiaría y una idea. El autor marca "Me sirvió" y quien ayudó gana 3 puntos.
Reglas: máximo 15 puntos al día por feedback; respuestas de menos de 40 caracteres no puntúan; no puntuarse a sí mismo; parejas repetidas se marcan para revisión.
Medir: publicaciones que reciben respuesta en menos de 24 h.

==================================================
34. BUSCADOR DE COLABS
==================================================
Cómo funciona: perfil con nicho, horario, tipo de colab (dúo, respuesta, directo conjunto) y ejemplo. El bot sugiere 3 perfiles compatibles. Solo se crea un hilo privado cuando ambos aceptan.
Reglas: no pedir datos personales, ubicación exacta ni quedadas presenciales. Botones de Bloquear y Reportar. Límite de 5 solicitudes al día.

==================================================
35. EVENTOS Y SALA DE GRABACIÓN
==================================================
Usa los eventos programados de Discord: "Noche de estrenos" (ver y comentar videos), "Hora de grabar" (todos graban a la vez en voz) y "Clínica de videos" (el staff revisa voluntarios). Botón "Recordarme" y aviso 15 minutos antes solo a quien lo pidió. Premiar asistencia una vez por evento.

==================================================
36. RADAR DE TENDENCIAS
==================================================
Los miembros envían sonido o formato, link, nicho y cómo usarlo. El staff aprueba antes de publicar. Votos "La voy a usar". Cada tendencia caduca a los 7 días. El bot no inventa tendencias ni las extrae de TikTok: todas vienen de personas.

==================================================
37. ACADEMIA NOX
==================================================
Lecciones cortas en el panel: gancho, guion, luz, audio, subtítulos, portada, constancia y lectura de estadísticas. Cada lección: explicación, ejemplo y una misión práctica que se entrega con un link. Completar el curso da insignia. El contenido es editable por el staff.

==================================================
38. INSIGNIAS, TEMPORADAS Y SALÓN DE LA FAMA
==================================================
- Insignias: Primer video, Buen compañero, 7 días, 30 días, Colaborador, Ganador de reto. Se ven en "Mi perfil".
- Temporadas de 6 semanas: tabla propia que se reinicia; los puntos totales no se borran.
- Varias tablas: Más ayudó, Más constante, Mejor reto y Novato destacado, para que no gane siempre la misma persona.
- Salón de la fama: mensaje fijo por temporada con los ganadores, solo con su permiso.

==================================================
39. MI PROGRESO
==================================================
El miembro puede registrar por video vistas, likes, comentarios y compartidos con captura. Se muestran como datos declarados por el usuario, privados por defecto. El panel compara contra su propio promedio anterior, nunca contra otros. Botón "Compartir mi récord" opcional.

==================================================
40. PADRINOS E INVITACIONES
==================================================
- Cada novato puede pedir un padrino voluntario durante 7 días, con 3 misiones: presentarse, subir un video y dar un feedback.
- Invitaciones: cuentan solo si el invitado se verifica, permanece 7 días y participa al menos una vez. Si sale antes, no cuenta.
- Meta colectiva: barra de progreso (por ejemplo 100 miembros activos) que desbloquea un evento especial.

==================================================
41. RESUMEN SEMANAL PARA COMPARTIR
==================================================
Cada domingo el bot genera una tarjeta con ganadores, retos y número de apoyos. Solo incluye a quien aceptó aparecer. El staff la descarga y la publica a mano en el TikTok oficial de la comunidad con el hashtag #NoxCrew. Es la forma de atraer gente de fuera.

==================================================
42. BUZÓN DE SUGERENCIAS
==================================================
Modal con título y detalle. Publicación con votos a favor y en contra, uno por persona. Estados: Pendiente, En revisión, Aceptada, Hecha, Rechazada con motivo. Aviso privado al autor cuando cambie.

==================================================
43. PLAN DE LANZAMIENTO DE 30 DÍAS (para el README)
==================================================
- Semana 1: invitar de 15 a 30 creadores activos, activar verificación, videos y feedback. Preguntar qué les confunde.
- Semana 2: primer reto #NoxCrew y primera Noche de estrenos.
- Semana 3: colabs y cadena creativa.
- Semana 4: primer resumen público y campaña de invitación.
No activar todo el primer día: demasiados canales vacíos desaniman.
Métricas en NOX CONTROL: miembros activos por semana, porcentaje de novatos que publican en 48 h, miembros que vuelven a los 7 días, feedback respondido y participantes por reto. Desactivar lo que no se use.

==================================================
44. FASES ADICIONALES
==================================================
- Fase 6: reto semanal, laboratorio, sugerencias, insignias y padrinos.
- Fase 7: colabs, cadenas, duelos y eventos.
- Fase 8: tendencias, academia, temporadas, progreso, resumen semanal y métricas.
La ZIP final, el README y las pruebas completas se entregan al terminar la Fase 8 (sustituye lo dicho para la Fase 5).
Para cada función añade: modelos Prisma y migración, validación zod, permisos, botones persistentes, pantalla en NOX CONTROL y pruebas vitest de límites y votos duplicados.

==================================================
45. TIENDA DE PUNTOS Y @everyone AUTOMÁTICO
==================================================
Esta sección se construye en la Fase 6 y prevalece sobre las anteriores si las contradice.

Tienda:
- Botón "Tienda" en el panel del miembro. Muestra saldo, precio y el botón "Canjear", con confirmación.
- Artículo principal: 1 promoción con @everyone = 200 puntos (precio editable).
- Máximo 1 compra por persona cada 7 días.
- El saldo gastable es la suma de PointsLedger. Comprar resta saldo, pero no baja el nivel ni la posición en el ranking.
- El cobro y la creación del premio van en una sola transacción, sin saldo negativo ni doble cobro por doble clic.

Premio semanal para boosters:
- Cada lunes a las 12:00 cada booster activo (premiumSince) recibe 2 promociones con @everyone (cantidad editable).
- No se acumulan: caducan a los 7 días.
- Quien empieza a boostear a mitad de semana espera al siguiente lunes. Así, quitar y poner el boost no genera premios extra.
- Si deja de boostear, sus premios de booster sin usar se anulan.
- La entrega es única por usuario y semana, aunque el bot se reinicie.

Uso y publicación automática:
- "Mi perfil → Mis promociones" muestra cada una con su caducidad y el botón "Usar".
- El miembro envía el link de TikTok; el bot lo valida, muestra vista previa y pide confirmar.
- El bot publica solo en ・ᴀɴᴜɴᴄɪᴏs con allowedMentions: { parse: ["everyone"] }. El usuario nunca recibe el permiso.
- Límite global: 3 @everyone de promociones al día, entre las 10:00 y las 22:00, separados al menos 3 horas. Las demás esperan en una cola por orden de llegada.
- Una promoción que entra en la cola antes de caducar ya no caduca.
- Aviso por DM 24 h antes de caducar.
- "Reportar" en cada publicación; el staff puede cancelar una en cola y devolver el premio.

BD: Reward añade origen (ranking, tienda, booster, manual), semana y estado en cola o cancelado. Índice único por usuario, semana y número de premio de booster.
Pruebas vitest: compra simultánea, caducidad, entrega semanal sin duplicados, pérdida del boost y cola diaria.

==================================================
46. COMPLEMENTOS
==================================================
Se integran en la fase de su módulo y prevalecen sobre lo anterior. Conserva el nombre NOX CREW y la estética negra: negro, gris, blanco y plata.

Tutoriales (en info, con botones Empezar · Publicar · Roles y boosters · Puntos · Soporte, editables desde NOX CONTROL):
cómo empezar, publicar paso a paso, apoyar con comentarios útiles, boosters, recompensas y tickets.
Bienvenida: un solo DM breve; el resto se consulta en info.

Roles: añadir Staff, Promotor, Avisos TikTok (es el rol Crecedores, no crear dos), Avisos generales y Miembro. Nunca crear un segundo @everyone. Ver perfil en la tarjeta solo dentro de "Apoyar" si el autor compartió su @.

Promociones destacadas: tipos normal, destacada, booster, ganador y administración; guardar autor, video, tipo, fechas, aprobador y estado. Requieren consentimiento del creador. Los canjes de tienda y booster se publican solos tras la confirmación del autor; el resto requiere aprobación. El staff puede cancelar antes de publicar.
Anuncios: informativo, evento, destacado, ganador, booster, mantenimiento y seguridad. Configurable quién autoriza, en qué canal, límite e intervalo; registrar quién aprobó y publicó.

Boosters: registrar inicio y fin, DM de activación, prioridad de tickets, color, cupos, próximo beneficio y usados. Beneficios editables sin código.

Recompensas: además de la sección 13, feedback útil +5, reporte válido +5, ayudar a un nuevo +5, revisión comunitaria +3, actividad comunitaria +2 y constancia semanal +10, con validación del staff. Las capturas no son prueba definitiva. Empate: sorteo registrado. El ganador semanal tiene 48 h para reclamar; si expira pasa al siguiente. Cierre idempotente. Niveles, logros e historial en Mi perfil.

Tickets: categorías ayuda, cuenta, publicación, recompensas, booster, reporte y apelación. Quitar miembro, motivo de cierre, historial, un abierto por categoría y usuario.

Seguridad: niveles Normal, Precaución (más registros), Alerta (retiene publicaciones sospechosas) y Emergencia (pausa promociones). Lista de excepciones y botón para volver a Normal. Sin expulsiones masivas sin confirmación humana.

Integraciones: en Ajustes, enlaces a https://dyno.gg/ y https://mee6.xyz/ con descripción, presencia, permisos y guía. No pedir tokens ni fingir que se configuraron.

Comandos extra: /help, /status, /sync (admin) y /emergency (admin).
Mantenimiento: revisión periódica de conexiones, canales, roles, paneles, tareas y permisos; reparar sin duplicar ni borrar. Respaldo de PostgreSQL con guía de restauración y sin secretos.
Permisos: el README lista los mínimos por módulo (incluye Manage Channels, Manage Roles, Manage Messages, hilos, Moderate Members, Kick, Ban, View Audit Log, Manage Guild, Manage Webhooks y Mention Everyone). Se mantiene Administrador como opción de instalación; documentar la alternativa sin él.
Variables extra: acepta DISCORD_CLIENT_ID (en lugar de CLIENT_ID), DISCORD_GUILD_ID (en lugar de GUILD_ID), TIMEZONE y OWNER_IDS; define una sola de cada una.
Datos extra: modelos para configuración de canales, roles, módulos, promociones e historial, cooldowns, beneficios y canjes, mensajes y transcripciones de tickets, ganadores, eventos de seguridad, integraciones, tareas programadas, paneles, tutoriales y anuncios. IDs como texto; puntos corregidos con movimientos compensatorios.
Escala: eventos duplicados, colas persistentes, monitorización y sharding cuando haga falta. No prometer 100.000 miembros sin pruebas de carga.
Auditoría: si ya existe código, revisarlo y corregirlo antes de reconstruir.
Pruebas extra: instalación repetida, permisos insuficientes, pérdida de boost, empates, cierre repetido, reconexión de Discord y PostgreSQL y reinicio de Railway. Incluir Dockerfile solo si hace falta.
