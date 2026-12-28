# Arquitectura

## Capas
- `config`: validación de variables de entorno y constantes del servidor.
- `db`: instancia Prisma y reconexión con backoff.
- `setup`: instalación idempotente de roles y canales por nombre exacto y persistencia del informe.
- `modules`: servicios de dominio independientes de la UI.
- `interactions`: router central para componentes persistentes y formularios.
- `jobs`: tareas recurrentes que solo deben operar con datos persistidos.

## Persistencia
PostgreSQL es la fuente de verdad. Los IDs de Discord se almacenan como texto para evitar pérdida de precisión. Puntos y premios deben modificarse en transacciones. Los votos tienen índices únicos por votante y entidad. Las tablas de auditoría se conservan para reconstruir decisiones.

## Interacciones persistentes
Los `customId` se versionan y enrutan por prefijo. No se deben guardar sesiones solo en memoria. Los formularios deben validar con Zod en la capa de entrada antes de invocar servicios.

## Escalabilidad
Una réplica es la configuración inicial. Si se activa sharding, los trabajos programados deben ejecutarse desde un único worker con lock distribuido en PostgreSQL. No se promete capacidad para 100.000 miembros sin pruebas de carga, medición de intents y límites de API.

## Seguridad de anuncios
Las menciones se permiten por lista blanca de roles/usuarios. El usuario nunca recibe permiso de `MentionEveryone` por verificar, subir de nivel o recibir una recompensa. El bot debe confirmar que el canal y el rol están configurados antes de publicar.
