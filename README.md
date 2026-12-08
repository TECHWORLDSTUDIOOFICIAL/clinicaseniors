# Clínica Seniors: sitio web

Página informativa de Clínica Seniors (Managua, Nicaragua). Es un sitio estático con HTML, CSS y JavaScript puro, sin dependencias ni paso de compilación.

## Estructura

```
index.html          Página completa (secciones, iconos SVG, datos SEO)
css/styles.css      Estilos, paleta, animaciones y diseño responsive
js/data.js          Contenido: contacto, especialidades, diagnósticos, testimonios
js/main.js          Interacción: animación de entrada, menú, buscador, carrusel, formulario
assets/img/         Logo (y sus capas para la animación), fotos y favicon
```

## Secciones

1. Animación de entrada: se dibuja una línea de electrocardiograma y el logo se arma por partes. Se muestra una vez por sesión, se puede saltar con un clic o una tecla y no aparece si el sistema pide reducir el movimiento.
2. Inicio, con botones de WhatsApp y la "línea de vida" (de la infancia al adulto mayor).
3. Accesos rápidos: agendar, exámenes, llamar, cómo llegar.
4. Nosotros.
5. Especialidades: 13 áreas con buscador (también encuentra síntomas, por ejemplo "presión" o "piel") y filtros.
6. Diagnóstico y farmacia.
7. Atención integral, en 5 pasos.
8. Testimonios en carrusel.
9. Preguntas frecuentes.
10. Contacto: formulario que abre WhatsApp con el mensaje listo, mapa y datos.

## Verlo en tu computadora

Abre `index.html` en el navegador, o sirve la carpeta:

```bash
python3 -m http.server 8000
```

## Editar contenido

Teléfonos, especialidades, exámenes y testimonios están en `js/data.js`. Cambia el texto ahí y la página se actualiza sola.

## Siguiente paso: Supabase

`js/data.js` tiene la misma forma que tendrían las tablas. Para conectarlo:

- Crear las tablas `especialidades`, `diagnosticos` y `testimonios` con los mismos campos.
- En `js/main.js`, cargar esos datos con `supabase-js` antes de dibujar las listas, en lugar de leer `window.CLINICA`.
- El formulario de citas puede guardar en una tabla `citas` además de abrir WhatsApp.

## Publicar

Al ser estático, funciona en GitHub Pages, Netlify, Vercel o cualquier hosting. En GitHub Pages: Settings → Pages → rama `main`, carpeta raíz.
