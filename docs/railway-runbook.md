# Runbook de Railway

## Despliegue inicial
1. Crea un proyecto en Railway.
2. Añade un servicio PostgreSQL.
3. Añade el servicio de bot desde el repositorio.
4. Comprueba que el servicio detectó `railway.json`.
5. Añade las variables de entorno de `.env.example`.
6. Configura `DATABASE_URL` con la referencia del servicio Postgres.
7. Revisa que el dominio público del servicio apunta al puerto HTTP para health checks.
8. Despliega y sigue el log de migraciones y el mensaje de inicio.
9. Registra slash commands una vez que la aplicación esté creada.
10. Confirma `/health` y `/status`.

## Reinicio
Un reinicio normal debe cerrar el cliente de Discord, servidor HTTP y Prisma. Los datos persistentes permanecen en PostgreSQL. Los trabajos cron deben ser idempotentes porque un reinicio puede ocurrir cerca de la hora de ejecución.

## Fallos comunes

### Healthcheck 503
- Comprueba que Discord conectó.
- Comprueba que la base de datos está disponible.
- Comprueba `DATABASE_URL` y el límite del pool.
- Revisa logs de `ClientReady` y Prisma.

### El bot no crea canales o roles
- Comprueba Manage Channels y Manage Roles.
- Comprueba que el rol del bot esté por encima de los roles nuevos.
- Comprueba que el bot esté en el servidor objetivo.
- Ejecuta `/reparar` después de corregir permisos.

### Los comandos no aparecen
- Comprueba Client ID y Guild ID.
- Comprueba que la aplicación invitada incluye `applications.commands`.
- Ejecuta `npm run register`.
- Revisa el error de Discord REST en logs.

### Migración fallida
- No borres tablas manualmente.
- Comprueba el estado de `prisma migrate status`.
- Haz un backup antes de resolver conflictos.
- Ejecuta migraciones desde el deploy command, no desde múltiples réplicas.

## Restauración de PostgreSQL
La restauración debe hacerse en una ventana de mantenimiento. Verifica primero el backup, restaura en una base de ensayo, ejecuta comprobaciones de integridad y solo entonces cambia la URL del servicio. No compartas archivos de backup públicamente.
