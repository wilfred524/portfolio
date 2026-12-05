# Experiencia y proyectos

> Archivo de ejemplo. En el despliegue real cada proyecto lleva el detrás de escena
> (decisiones, lo que se rompió, qué hizo cada persona del equipo); aquí se resume lo que
> la página ya cuenta.

## GAF Technology Solutions · desarrollador backend · oct 2025 – jul 2026

Fintech de crédito por libranza en Colombia, equipo de tecnología de 4 personas.

- **Motor de reglas de crédito:** las políticas viven como datos en PostgreSQL y el área
  de negocio las ajusta sin desplegar código.
- **Proceso mensual de puntaje:** ETL en Python en Docker con cron; más de 320.000
  personas por corrida, idempotente y reanudable.
- **Normalización de la base de datos:** una tabla plana de 159 columnas pasa a un
  modelo relacional; 137 columnas descartadas, cada una con su motivo, y un catálogo
  único de conceptos.
- **Optimización de consultas:** de 39 s a 5 s en el caso medido, limitando el alcance
  antes de consultar, con índices y paginación.
- **Firma electrónica, control de accesos, migración por capas e infraestructura:** ver
  el detalle de cada proyecto en la página.

*Laravel · Vue.js · Inertia.js · PostgreSQL · MySQL · Python · Docker · GCP*

## Freelance · desarrollador backend · ago 2026 – actualidad

- **Gestienda:** plataforma para pequeños comercios (ventas a crédito, cobros e
  inventario) con las reglas de saldo en PostgreSQL y funcionamiento sin conexión.
- **Sitio web y cotizador para una vidriería (en desarrollo):** el Excel de precios del
  cliente convertido en un motor en Python con una API que devuelve solo el precio pedido.
