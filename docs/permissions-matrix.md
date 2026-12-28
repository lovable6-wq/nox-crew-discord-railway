# Matriz de permisos por canal y rol

Esta matriz es una guía para la instalación. Los overwrites reales deben validarse en un servidor de pruebas porque la jerarquía de roles y los permisos heredados de categorías pueden cambiar el resultado.

| Zona | @everyone | No verificado | Verificado | Moderador | Admin | Bot |
|---|---|---|---|---|---|---|
| Verificación | Ver canal y leer | Ver y usar botón | Oculto | Gestionar mensajes | Gestionar | Enviar, insertar, gestionar |
| Información | No ver hasta verificar si así se decide | Ver | Ver | Gestionar | Gestionar | Publicar tutoriales |
| Anuncios | No escribir | No escribir | Leer | Leer | Publicar | Publicar menciones permitidas |
| Chat | No ver | No ver | Leer y escribir | Moderar | Gestionar | Moderar y registrar |
| Subir | No ver | No ver | Enviar enlace | Moderar | Gestionar | Leer y borrar entrada |
| Videos | No ver | No ver | Leer y usar botones | Moderar | Gestionar | Publicar embeds |
| Panel | No ver | No ver | Leer y usar componentes | Leer | Gestionar | Publicar panel |
| Ayuda | No ver | No ver | Abrir ticket | Atender tickets | Gestionar | Crear canales privados |
| Boosters | No ver | No ver | Solo si boostea | Moderar | Gestionar | Publicar beneficios |
| Staff | No ver | No ver | No ver | Solo canales asignados | Ver | Acceso operativo |

## Reglas de jerarquía
- El rol del bot debe estar por encima de todos los roles que administra, pero nunca por encima del dueño.
- La verificación no debe añadir permisos de administración, gestión de roles, menciones globales ni moderación.
- Los roles de nivel son cosméticos y de acceso a beneficios limitados. No son roles de confianza.
- El rol de avisos debe ser mencionable solo por el bot y por administradores que lo necesiten.
- No se debe crear un segundo rol que suplante a @everyone.

## Instalación de privilegios mínimos
El bot necesita leer canales, enviar mensajes, insertar enlaces y embeds, leer historial, responder interacciones, gestionar roles/canales según el auto-setup, gestionar mensajes de la cola de publicación, crear hilos, moderar miembros y leer audit logs. No concedas permisos que no utilices. Si no se concede Administrator, el auto-setup debe fallar de forma explícita en los pasos sin permisos y no continuar fingiendo que se configuraron.
