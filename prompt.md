# Reestructuración Completa del Portafolio/Currículum en Astro

## Contexto

Necesito que reestructures completamente mi sitio web desarrollado en **Astro** para convertirlo en una hoja de vida profesional moderna, visualmente atractiva y optimizada para reclutadores, empresas y clientes.

Toda la información de mi hoja de vida se encuentra en el archivo:

```txt
curriculum.md
```

Debes leer y utilizar toda la información contenida en ese archivo como fuente principal de datos.

La fotografía de perfil debe cargarse desde:

```txt
public/images/profile.webp
```

---

# Objetivo

Transformar el sitio actual en un currículum digital profesional con diseño moderno, elegante, responsive y enfocado en destacar mi experiencia y certificaciones en Seguridad y Salud en el Trabajo (SST).

El resultado debe sentirse como un portafolio profesional premium, similar a los mejores CV online actuales.

---

# Estructura requerida

## 1. Hero / Presentación

Crear una sección Hero de alto impacto que incluya:

* Fotografía de perfil (`public/images/profile.webp`)
* Nombre completo
* Cargo principal
* Breve resumen profesional
* Ubicación
* Teléfono
* Correo electrónico

### Badge principal destacado

Mostrar de forma muy visible y destacada:

```txt
🏆 Licencia SST Nacional Vigente - Resolución 988 de 2024
```

Este badge debe ser el elemento más llamativo de toda la página.

Puede utilizar:

* Gradientes
* Glow
* Iconografía
* Colores de acento
* Animaciones suaves

---

## 2. Perfil Profesional

Crear una sección dedicada al perfil profesional.

Debe presentar el contenido de forma elegante y fácil de leer.

Incluir:

* Resumen profesional
* Especializaciones
* Años de experiencia estimados
* Sectores donde ha trabajado

---

## 3. Habilidades

Convertir todas las habilidades encontradas en `curriculum.md` en badges visuales.

Ejemplo:

* Gestión de riesgos laborales
* SG-SST
* Investigación de incidentes
* Trabajo seguro en alturas
* Espacios confinados
* Gestión documental
* Capacitación SST
* Inspecciones de seguridad
* Gestión de EPP
* Auditorías internas

Utilizar badges modernos y organizados por categorías.

---

## 4. Competencias

Crear una sección independiente para competencias.

Presentarlas mediante:

* Cards
* Chips
* Badges
* Progress indicators

según lo que visualmente resulte más atractivo.

---

## 5. Experiencia Laboral

Crear una línea de tiempo (Timeline) profesional.

Cada experiencia debe incluir:

* Empresa
* Cargo
* Ciudad
* Fechas
* Funciones principales
* Logros destacados

La timeline debe ser responsive.

Destacar visualmente:

### Docente SST

Instituto System Center

### Auxiliar SST

Aceites S.A.

### Inspector SISO

Consorcio Intersocial

### Aprendiz Productivo

Interaseo

### Inspector SST

Díaz Santana Construcciones

---

## 6. Educación

Crear una sección académica visual.

Mostrar cada formación en una card.

Destacar:

### Administrador de la Seguridad y Salud en el Trabajo

Universidad del Magdalena

### Tecnólogo en Gestión Integrada de la Calidad, Medio Ambiente, Seguridad y Salud Ocupacional

SENA

### Técnico en Seguridad Ocupacional

Corporación Técnica del Norte

### Bachiller Académico

IED Juan Acosta Solera

---

## 7. Licencias y Certificaciones

Esta sección debe tener prioridad visual.

Crear tarjetas destacadas para:

### Licencia SST Nacional

Información:

* Resolución 988 de 2024
* Vigencia nacional
* Vigencia 10 años

Debe verse como una certificación premium.

---

## 8. Cursos y Diplomados

Agrupar los cursos por categorías:

### Trabajo Seguro en Alturas

* Coordinador de Trabajo Seguro en Alturas
* Trabajo Seguro en Alturas Avanzado
* Reentrenamiento
* Actualización de Coordinadores

### Seguridad y Emergencias

* Espacios Confinados
* Primeros Auxilios
* Atención de Emergencias

### Gestión SST

* SG-SST
* Riesgos
* Accidentes Laborales

### Calidad e ISO

* ISO 9001
* Auditorías
* Gestión de Calidad

### Medio Ambiente

* Derecho Ambiental
* Gestión de Residuos
* Potabilización de Agua

### Educación y Docencia

* Docencia Universitaria
* Formación Virtual
* Competencias

Mostrar cada curso mediante badges o tarjetas compactas.

---

## 9. Reconocimientos

Crear una sección especial para:

* Aprendiz Investigador SENA
* Estudiante Investigador REDCOLSI
* Mención Honorífica por Rendimiento Académico

Utilizar iconografía y diseño destacado.

---

## 10. Referencias

Crear sección de referencias laborales.

Mostrar:

* Nombre
* Cargo
* Empresa
* Teléfono

En formato de tarjetas elegantes.

---

# Diseño

## Estilo visual

Utilizar un diseño moderno tipo:

* Profesional corporativo
* Premium
* Minimalista
* Elegante
* Responsive

Inspiración:

* Portfolio profesionales modernos
* CV online premium
* LinkedIn Premium
* Resume.io
* FlowCV

---

## UX

Implementar:

* Navegación suave
* Scroll animations
* Reveal animations
* Hover effects
* Cards modernas
* Responsive completo

---

## SEO

Agregar:

* Meta title
* Meta description
* Open Graph
* Structured data para persona profesional

---

## Accesibilidad

Mantener:

* Buen contraste
* Navegación por teclado
* Etiquetas semánticas
* Optimización móvil

---

# Requerimientos técnicos

* Mantener Astro como framework principal.
* Reutilizar componentes existentes cuando sea posible.
* Crear componentes nuevos cuando sea necesario.
* Organizar correctamente el código.
* Mantener buenas prácticas.
* Evitar código duplicado.
* Utilizar TypeScript cuando aplique.

---

# Fuente de datos

Usar exclusivamente:

```txt
curriculum.md
```

para poblar todas las secciones.

Usar:

```txt
public/images/profile.webp
```

como fotografía principal del Hero.

Analiza el contenido completo de `curriculum.md`, identifica toda la información disponible y distribúyela inteligentemente dentro de la estructura propuesta.
