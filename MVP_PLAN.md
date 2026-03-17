# MVP - Simulador de Entrevistas IA

## Objetivo
Permitir al usuario simular una entrevista laboral por texto y recibir feedback útil al final.

## Alcance del MVP
- Simulación por texto
- 8 preguntas por entrevista
- Adaptación por puesto, nivel y tipo de empresa
- Feedback final con puntuación, fortalezas, debilidades y recomendaciones

## Pantallas
1. `/` Landing
2. `/interview/setup` Configuración
3. `/interview/session` Entrevista
4. `/interview/result` Resultado

## Flujo
Landing -> Setup -> Session -> Result

## Datos iniciales
### Obligatorios
- puesto
- nivel: junior | mid | senior
- tipo de empresa: startup | pyme | enterprise

### Opcionales
- idioma: español | inglés
- descripción de vacante

## Fuera del MVP
- login
- historial
- base de datos compleja
- voz
- vídeo
- pagos
- exportación PDF
- dashboard
- entrevistas técnicas con editor de código