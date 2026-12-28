# Mapa de las ocho fases NOX CREW

| Fase | Alcance representado en el proyecto | Validación necesaria |
|---|---|---|
| 1 | Configuración, Prisma, health, Railway, auto-setup, roles, canales, verificación | Revisar permisos y ejecutar setup en servidor de pruebas |
| 2 | Vídeos, apoyos, pruebas, hash de imágenes, puntos, ranking y premios | Completar colas de revisión y UI de moderación de pruebas |
| 3 | Casos, moderación, AutoMod y auditoría | Añadir comandos completos para cada acción y pruebas de jerarquía |
| 4 | Anti-raid, señales anti-nuke, backups y tickets | Añadir restauración selectiva con doble confirmación y transcripciones |
| 5 | Paneles y crecimiento base | Conectar cada acción de panel a su servicio |
| 6 | Retos, laboratorio, sugerencias, insignias, padrinos y tienda | Completar paneles y jobs de cierre/reclamación |
| 7 | Colabs, cadenas, duelos y eventos | Completar emparejamiento, expiraciones y recordatorios persistentes |
| 8 | Tendencias, academia, temporadas, progreso, resumen y métricas | Completar panel de administración, tarjetas y pruebas de carga |

Los modelos Prisma y servicios de dominio proporcionan una base compartida. No se deben habilitar en producción las pantallas que aún no tengan una ruta de interacción terminada.
