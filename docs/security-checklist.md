# Lista de verificación de seguridad antes de producción

## Secretos y repositorio
- [ ] El token del bot está solo en variables privadas de Railway.
- [ ] `.env` está ignorado por Git.
- [ ] No hay tokens pegados en logs, capturas, issues ni documentación.
- [ ] El token se rota inmediatamente si aparece en un repositorio o mensaje.
- [ ] Las variables obligatorias fallan con un mensaje claro cuando faltan.

## Discord
- [ ] Intents privilegiados habilitados en Developer Portal.
- [ ] El bot tiene un rol por encima de los roles administrados.
- [ ] Los miembros no verificados no pueden acceder a los canales de comunidad.
- [ ] Los canales de staff no son visibles para miembros verificados.
- [ ] El rol de menciones no es libremente asignable ni mencionable por usuarios.
- [ ] El bot usa allowedMentions explícito en cada mensaje.
- [ ] Los comandos sensibles validan permisos efectivos y jerarquía.

## Datos
- [ ] PostgreSQL tiene respaldo automático habilitado.
- [ ] Los movimientos de puntos no se borran ni se editan sin auditoría.
- [ ] Las pruebas y adjuntos tienen política de retención.
- [ ] Los perfiles y métricas son privados por defecto.
- [ ] Los registros no almacenan contenido privado innecesario.
- [ ] Las transcripciones escapan HTML.

## Seguridad operativa
- [ ] Anti-raid se probó con cuentas de prueba y no sanciona automáticamente.
- [ ] Anti-nuke requiere revisión humana antes de acciones destructivas.
- [ ] La restauración se probó en un servidor desechable.
- [ ] Los tickets no piden contraseñas, tokens ni códigos de autenticación.
- [ ] El staff conoce cómo desactivar temporalmente módulos dañados.
- [ ] Se conoce el procedimiento de rotación de token y recuperación de base.
