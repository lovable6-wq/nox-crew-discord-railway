# 𝐍𝐎𝐗 𝐂𝐑𝐄𝐖 · Bot Discord + Railway

Proyecto TypeScript para gestionar una comunidad de creadores. El repositorio contiene la base ejecutable, persistencia PostgreSQL, auto-setup, verificación, publicaciones, registro de puntos, pruebas, moderación inicial, seguridad, tickets y modelos para los módulos comunitarios de las ocho fases.

> **Estado honesto de esta entrega:** el ZIP contiene más de 100 KB de archivos fuente y documentación. No se debe interpretar ese tamaño como garantía de que cada función descrita en el prompt ya tenga un flujo de interfaz completo. La base de datos y servicios cubren gran parte del dominio, pero hay módulos que requieren terminar su panel/flujo antes de activarlos en producción. El proyecto no ha sido probado contra un servidor real de Discord ni desplegado en Railway desde este entorno.

## Requisitos
- Node.js 22+
- PostgreSQL 15+
- Aplicación y bot creados en Discord Developer Portal
- Intents privilegiados `SERVER MEMBERS INTENT` y `MESSAGE CONTENT INTENT`

## Instalación local
1. Descomprime el ZIP y entra a `noxcrew`.
2. Copia `.env.example` como `.env`.
3. Configura `DISCORD_TOKEN`, `DISCORD_CLIENT_ID`, `DISCORD_GUILD_ID` y `DATABASE_URL`.
4. Instala dependencias: `npm install`.
5. Genera Prisma: `npx prisma generate`.
6. Aplica migraciones: `npx prisma migrate deploy`.
7. Registra comandos: `npm run register`.
8. Compila: `npm run build`.
9. Arranca: `npm start`.

## Railway
1. Sube el proyecto a un repositorio privado de GitHub. No subas `.env`.
2. Crea un proyecto Railway y añade PostgreSQL.
3. Conecta el repositorio y selecciona la rama `main`.
4. En Variables añade los valores de `.env.example`. Para la base usa `${{Postgres.DATABASE_URL}}`.
5. Conserva `railway.json`: Railpack instala dependencias con `npm install`, compila, migra y arranca el bot.
6. Verifica `/health` en el dominio del servicio. Responde 200 cuando Discord y PostgreSQL estén listos; de lo contrario 503.
7. En logs busca `Setup completado`.

## Discord y permisos
Para la instalación sencilla se puede conceder Administrator al bot, manteniéndolo arriba de los roles que administra. Para una instalación de privilegios mínimos, concede solo: View Channels, Send Messages, Embed Links, Read Message History, Manage Roles, Manage Channels, Manage Messages, Create/Manage Public Threads, Create/Manage Private Threads, Moderate Members, Kick Members, Ban Members, View Audit Log, Manage Guild, Manage Webhooks y Mention Everyone solo si el bot publicará promociones. Nunca otorgues permisos de moderación a usuarios normales.

El rol `ᴠᴇʀɪꜰɪᴄᴀᴅᴏ` es la puerta de acceso. Revisa los overwrites después del auto-setup y confirma que el canal de verificación siga visible a @everyone. El bot no puede administrar roles que estén por encima de su rol más alto.

## Variables
`DISCORD_CLIENT_ID` también sustituye al antiguo `CLIENT_ID`; `DISCORD_GUILD_ID` sustituye `GUILD_ID`; `TIMEZONE` define los trabajos; `OWNER_IDS` es una lista separada por comas. El token existe únicamente en Railway o en `.env` local ignorado por Git.

## Comandos incluidos
- `/panel`
- `/perfil`
- `/ticket`
- `/status`
- `/setup`
- `/reparar`
- `/sync`

## Límites y comportamiento
- Cooldown de publicación: 2 minutos.
- Ventana móvil de cupo: 8 horas.
- Pruebas de imagen: PNG/JPG/WEBP, máximo 8 MB, SHA-256 y huella perceptual básica.
- Los apoyos miden una confirmación de intención y un tiempo mínimo. **No demuestran que se haya dado like, seguido o compartido realmente.**
- No se automatizan likes, follows, comentarios ni vistas de TikTok. No se garantiza viralidad.
- Las señales anti-trampas solo deben abrir revisión humana, nunca sancionar automáticamente.
- Los backups de estructura no restauran mensajes. Los recursos recreados reciben IDs nuevos.

## Seguridad
Todos los envíos deben usar `allowedMentions` explícito. El uso de `@everyone` debe quedar reservado al bot en publicaciones autorizadas y al staff con permisos explícitos. La restauración de backups y acciones anti-nuke deben pasar confirmación humana. Antes de producción, revisa jerarquía, overwrites y permisos del bot.

## Guía rápida para staff
1. Verifica que el bot esté arriba y que `/health` responda 200.
2. Usa `/reparar` después de corregir permisos.
3. Revisa #seguridad a diario y clasifica alertas.
4. Revisa pruebas sospechosas manualmente.
5. No sanciones por una señal aislada de fraude.
6. Confirma que el creador consintió cualquier promoción pública.
7. No uses campañas que obliguen a interacciones artificiales. Promueve feedback genuino y creación original.

## Plan de lanzamiento de 30 días
- Semana 1: incorporar un grupo pequeño, validar verificación y publicaciones.
- Semana 2: reto semanal y primera noche de estrenos.
- Semana 3: probar colaboraciones y cadena creativa.
- Semana 4: publicar resumen voluntario y medir retención.

No actives todas las funciones al mismo tiempo. Mantén pocos canales activos y mide participación real.

## Validación técnica pendiente
Ejecutar `npm ci`, `npx prisma validate`, `npx prisma generate`, `npm run build`, `npm test` y `npm run lint` en un entorno con acceso a npm. Antes de activar en el servidor, hacer pruebas en un servidor de ensayo. El código incluido debe revisarse y completarse antes de tratar el bot como sustituto integral de Dyno, Carl-bot, Wick o MEE6.
