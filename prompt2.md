# Ajustes de UX y Estructura del CV en Astro

Realiza las siguientes modificaciones sobre la implementación actual del sitio Astro.

## 1. Experiencia Laboral: cambiar Timeline Vertical por Timeline Horizontal

La sección **Experiencia Laboral** no debe mostrarse en formato vertical.

Debe convertirse en un **timeline horizontal con scroll horizontal**, permitiendo al usuario desplazarse hacia la izquierda o derecha para visualizar todas las experiencias.

### Requisitos

* Mantener diseño responsive.
* En desktop permitir scroll horizontal suave.
* En móvil permitir swipe horizontal.
* Agregar indicadores visuales de desplazamiento.
* Mantener animaciones y efectos hover.
* Cada experiencia debe mostrarse en una card independiente.

### IMPORTANTE

Asegúrate de incluir TODAS las experiencias encontradas en `curriculum.md`, incluyendo:

#### Díaz Santana Construcciones S.A.S

* Inspector SST
* Aracataca – Magdalena
* Mayo 2018 – Septiembre 2018

#### Interaseo S.A.S E.S.P

* Aprendiz Productivo de Sistemas Integrados
* Soledad – Atlántico
* Julio 2019 – Diciembre 2019

#### Consorcio Intersocial

* Inspector SISO de Interventoría
* Aracataca – Magdalena
* Julio 2020 – Agosto 2020

#### Aceites S.A.

* Auxiliar de Seguridad y Salud en el Trabajo
* El Retén – Magdalena
* Octubre 2020 – Julio 2021

#### Instituto System Center

* Docente de Seguridad y Salud en el Trabajo
* Barranquilla – Atlántico
* Agosto 2021 – Actualidad

### Muy importante

No resumir ni omitir funciones.

Cada experiencia debe conservar toda la información laboral relevante presente en `curriculum.md`.

Las capturas de pantalla muestran claramente experiencias que actualmente parecen incompletas o resumidas.

Verifica cuidadosamente que todas las funciones, responsabilidades y descripciones originales estén presentes.

---

## 2. Cursos y Diplomados

La sección de cursos y diplomados debe cambiarse a un formato horizontal.

### Requisitos

* Cards horizontales.
* Scroll horizontal.
* Agrupación por categorías.
* Swipe en móvil.
* Flechas de navegación opcionales.

Categorías:

* Trabajo Seguro en Alturas
* Seguridad y Emergencias
* Gestión SST
* Calidad e ISO
* Medio Ambiente
* Educación y Docencia

---

## 3. Formación Académica

La sección de formación académica debe mostrarse horizontalmente.

### Requisitos

* Timeline horizontal o cards horizontales.
* Scroll horizontal.
* Diseño tipo trayectoria académica.
* Destacar visualmente:

  * Administrador de la Seguridad y Salud en el Trabajo
  * Tecnólogo SENA
  * Técnico en Seguridad Ocupacional
  * Bachiller Académico

---

## 4. Reorganización del orden de secciones

Mover las siguientes secciones mucho más arriba dentro de la página.

### Orden deseado

1. Hero / Presentación
2. Badge Licencia SST Nacional Vigente
3. Perfil Profesional
4. Habilidades
5. Competencias
6. Referencias Laborales
7. Referencias Personales
8. Experiencia Laboral
9. Formación Académica
10. Licencias y Certificaciones
11. Cursos y Diplomados
12. Reconocimientos

Las referencias deben estar visibles antes de la experiencia laboral.

---

## 5. WhatsApp: mejorar experiencia de contacto

Actualmente el botón flotante de WhatsApp inicia conversación inmediatamente.

Cambiar este comportamiento.

### Nuevo flujo

Al hacer clic en el botón flotante:

Abrir un modal o panel.

Dentro del modal mostrar:

### Mensajes rápidos predeterminados

Opción 1:

```txt
Hola Aldair, vi tu hoja de vida y me gustaría conocer más sobre tu perfil profesional.
```

Opción 2:

```txt
Hola Aldair, estoy interesado en contratar servicios relacionados con Seguridad y Salud en el Trabajo.
```

Opción 3:

```txt
Hola Aldair, quisiera solicitar una asesoría en SG-SST.
```

Opción 4:

```txt
Hola Aldair, me gustaría contactarte para una oportunidad laboral.
```

### Mensaje personalizado

Agregar además:

* Campo textarea.
* Permitir escribir un mensaje completamente personalizado.

### Envío

NO abrir WhatsApp inmediatamente.

Solo abrir WhatsApp cuando el usuario presione explícitamente:

```txt
Iniciar Chat
```

En ese momento:

* Tomar el mensaje seleccionado o escrito.
* Codificarlo correctamente.
* Abrir WhatsApp con el mensaje prellenado.

---

## 6. Revisión completa de contenido

Antes de finalizar:

* Leer nuevamente `curriculum.md`.
* Verificar que ninguna experiencia laboral haya sido omitida.
* Verificar que ningún curso haya sido omitido.
* Verificar que ninguna certificación haya sido omitida.
* Verificar que todas las referencias estén visibles.
* Verificar que la información coincida con las capturas suministradas.

No resumir información importante.

Priorizar completitud, legibilidad y experiencia de usuario profesional.
