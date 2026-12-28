# Plan de pruebas

## Pruebas unitarias
- Validación de URLs canónicas y enlaces acortados de TikTok.
- Cooldown de publicación y ventana móvil de ocho horas.
- Cálculo de cupos por rol.
- Confirmación de apoyo con tiempo mínimo.
- Rechazo de duplicados de apoyo.
- SHA-256 y huella perceptual de imagen.
- Tope de 40 puntos diarios.
- Escalado de advertencias.
- Umbral anti-raid configurable.
- Detección de flood, invitaciones y menciones masivas.
- Votos únicos en retos y sugerencias.
- Límite de solicitudes de colaboración.
- Validación de permisos de dueño y jerarquía.

## Pruebas de integración
1. Conectar PostgreSQL de ensayo.
2. Aplicar migraciones desde cero.
3. Generar Prisma Client.
4. Insertar un servidor de prueba.
5. Ejecutar dos auto-setups consecutivos.
6. Confirmar que no hay duplicados de recursos.
7. Simular un usuario nuevo y completar verificación.
8. Publicar un enlace de prueba y verificar el mensaje generado.
9. Abrir y cerrar un ticket.
10. Reiniciar el proceso y comprobar que botones con customId siguen respondiendo.

## Pruebas de caos
- PostgreSQL no disponible durante el arranque.
- Discord Gateway desconectado.
- Railway reinicia durante una publicación.
- Dos confirmaciones simultáneas para el mismo apoyo.
- Dos canjes simultáneos con el mismo saldo.
- Fallo parcial de permisos durante auto-setup.
- Evento de auditoría sin executor identificable.

## Criterio de aprobación
No marcar una función como lista solo porque existe un modelo Prisma. Debe existir validación, autorización, operación transaccional cuando corresponda, respuesta de interacción, registro de auditoría y prueba automatizada. Toda acción destructiva requiere confirmación y recuperación documentada.
