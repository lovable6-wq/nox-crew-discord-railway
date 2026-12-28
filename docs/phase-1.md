# Fase 1 · Plataforma y acceso

## Arranque
La aplicación valida secretos antes de conectarse. PostgreSQL debe responder antes de iniciar Discord. El endpoint `/health` comprueba simultáneamente la sesión de gateway y una consulta `SELECT 1`. Railway usa una réplica y migraciones previas al arranque.

## Setup idempotente
Los recursos se buscan antes de crearse. El informe distingue recursos creados, existentes y fallidos. No se eliminan recursos ajenos. El equipo debe revisar overwrites de canales antes de dar por terminada la configuración: un error de permisos no debe bloquear la capacidad del dueño para recuperar el servidor.

## Verificación
La verificación utiliza interacción efímera. Se limita la cantidad de intentos y se registra el resultado. Cuentas nuevas, sin avatar o durante un incidente deben quedar en revisión manual. La verificación no concede permisos administrativos.

## Pruebas de aceptación
- Dos arranques seguidos no duplican roles ni canales.
- Sin DATABASE_URL el proceso no arranca.
- Si Discord no está listo, `/health` devuelve 503.
- Un usuario sin verificar no puede leer canales de comunidad.
