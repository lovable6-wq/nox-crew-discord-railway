# Diccionario de datos

| Modelo | Propósito | Campos clave | Protección |
|---|---|---|---|
| GuildConfig | Ajustes por servidor | guildId, modules, settings | Solo Owner/Admin |
| Member | Perfil de miembro | userId, handle, streak | Privado por defecto |
| VerificationAttempt | Intentos de captcha | userId, success, createdAt | Retención limitada |
| VideoPost | Videos compartidos | url, status, createdAt | Enlace público aportado por miembro |
| Support | Apoyos confirmados | videoId, userId | Único por video y usuario |
| SupportAttempt | Temporizador de apoyo | startedAt, consumedAt | No prueba interacción TikTok |
| Proof | Capturas de apoyo | SHA-256, pHash, status | Acceso limitado al staff |
| PointsLedger | Libro contable | amount, reason, approvedBy | No borrar movimientos |
| WeeklyRanking | Histórico de ranking | weekKey, position | Histórico conservado |
| Reward | Premios y promociones | origin, status, expiresAt | Requiere consentimiento |
| ModCase | Casos de moderación | targetId, moderatorId | Solo staff |
| TempAction | Acciones temporales | expiresAt, status | Persistente |
| Ticket | Soporte | category, status | Canal privado |
| Backup | Snapshot de estructura | payload | Solo Owner |
| Whitelist | Excepciones anti-nuke | userId | Solo dueño |
| AuditLog | Registro general | action, detail | Solo lectura en operación normal |
| FraudFlag | Señales antifraude | reason, status | Revisión humana |
| Challenge | Retos semanales | startsAt, endsAt | Público tras aprobación |
| ChallengeEntry | Entregas de reto | challengeId, userId | Una por persona y reto |
| ChallengeVote | Votos de reto | userId, entryId | Un voto por persona |
| Suggestion | Sugerencias | title, detail, status | Moderación del staff |
| SuggestionVote | Votos de sugerencia | userId, vote | Un voto editable |
| SecurityEvent | Alertas de seguridad | action, severity | Revisión humana |
| Chain | Cadena creativa | title, status | Participación voluntaria |
| ChainPart | Partes de cadena | userId, expiresAt | Una parte por persona por cadena |
| Duel | Duelo de creadores | userA, userB, dueAt | Consentimiento mutuo |
| CollabRequest | Solicitud de colaboración | fromUser, toUser | Límite diario |
| EventReminder | Recordatorios | eventId, userId | Opt-in |
| Trend | Radar de tendencias | url, niche, expiresAt | Aprobación del staff |
| AcademyLesson | Lecciones | body, mission | Editable por staff |
| LessonCompletion | Misiones completadas | lessonId, userId | Única por lección |
| Season | Temporadas | startsAt, endsAt | No borra puntos históricos |
| ProgressEntry | Métricas declaradas | views, likes, shares | Privado por defecto |
| SponsorPairing | Padrinos | mentorId, noviceId | Caduca en siete días |
| WeeklySummary | Resumen semanal | weekKey, content | Consentimiento de aparición |
| Announcement | Anuncios | kind, status, approvedBy | Registro de aprobación |
| Tutorial | Tutoriales | key, content | Editable por staff |

Los IDs externos de Discord se almacenan como `String`. Los importes de puntos son enteros y pueden ser negativos para correcciones compensatorias. Las fechas se guardan en UTC y se presentan con la zona horaria configurada.
