# Configuración en Discord Developer Portal

1. Crea una aplicación con nombre NOX CREW.
2. En la pestaña Bot, genera el token y guárdalo directamente en el gestor de variables de Railway.
3. Activa Server Members Intent y Message Content Intent. Habilita también los intents que realmente utilice el bot.
4. En OAuth2 URL Generator selecciona `bot` y `applications.commands`.
5. Selecciona permisos mínimos según la matriz de permisos.
6. Invita el bot al servidor de pruebas antes del servidor principal.
7. Copia Application ID a `DISCORD_CLIENT_ID`.
8. Copia el ID del servidor con Developer Mode a `DISCORD_GUILD_ID`.
9. Comprueba que el bot está arriba de los roles que administrará.

Nunca compartas el token del bot con un generador de invitaciones, un sitio de terceros, un repositorio o una conversación pública. Si alguien obtiene el token, puede controlar el bot. Rótalo desde Developer Portal.
