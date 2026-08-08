# Prompts de IA utilizados

### Prompt 1 — Modelado de datos
"Actúa como arquitecto de software. Define una estructura de datos para un sistema de finanzas personales que soporte Usuarios, Categorías, Transacciones y Presupuestos."
**Resultado:** Estructura de JSON relacional para localStorage.
**Análisis:** Se centralizó todo en un objeto `finanzas_db` para simplificar la persistencia.

### Prompt 2 — Lógica de Autenticación
"Desarrolla un sistema de autenticación en Vanilla JS que use localStorage para validar roles y proteger vistas."
**Resultado:** Módulo `AuthService`.
**Análisis:** Permite separar claramente la lógica de sesión de la persistencia de datos.

### Prompt 3 — Gestión de transacciones
"Crea un servicio para CRUD de transacciones financieras calculando balances automáticamente."
**Resultado:** `TransactionService`.
**Análisis:** Centraliza la lógica de negocio, evitando duplicidad en los componentes de UI.

(Resto de prompts documentados durante el desarrollo de filtros, admin, dashboard y validaciones...)
