# Invitación web – primer añito

Abre `index.html` en el navegador (o súbela a cualquier hosting estático: Netlify, GitHub Pages, etc.).

## 1. Agregar tu música
Pon tu canción en la **raíz del proyecto** (junto a `index.html`) con el nombre exacto:

```
musica.mp3
```

La música arranca con el primer toque del invitado en la pantalla, o al tocar "Click para reproducir" (navegadores no permiten sonido automático sin un toque). Hay también un botón flotante para pausar.

## 2. Agregar tus imágenes
Reemplaza los archivos de la carpeta `img/` **conservando el mismo nombre y extensión**. Ahora hay recuadros de ejemplo con el nombre y tamaño recomendado; al sobrescribirlos, tus imágenes aparecen solas.

| Archivo | Qué va | Tamaño sugerido | Formato |
|---|---|---|---|
| `fondo.jpg` | Fondo celeste de toda la página | 1080 x 1920 | JPG |
| `globos-esquina-izq.png` | Globos de la esquina superior izquierda | 600 x 600 | PNG transparente |
| `globos-esquina-der.png` | Globos de la esquina superior derecha | 600 x 600 | PNG transparente |
| `portada.png` | Imagen principal (castillo + personaje) | 800 x 800 | PNG transparente |
| `cinta.png` | Cinta dorada (el texto "Mi primer añito" se pone encima) | 900 x 300 | PNG transparente |
| `orejas-dorado.png` | Orejas doradas que van detrás de la foto | 900 x 600 | PNG transparente |
| `foto-bebe.jpg` | Foto del cumpleañero (se recorta en círculo) | 800 x 800 | JPG |
| `pergamino.png` | Pergamino (el mensaje se pone encima) | 900 x 1100 | PNG transparente |
| `banderin-izq.png` / `banderin-der.png` | Banderines con trompeta | 400 x 520 | PNG transparente |
| `globos-dorados-1.png` / `globos-dorados-2.png` | Grupos de globos pequeños | 400 x 400 | PNG transparente |
| `personaje-rey.png` | Personaje central | 700 x 900 | PNG transparente |
| `personaje-esquina.png` | Personaje de la esquina inferior | 800 x 800 | PNG transparente |
| `icono-direccion.png` | Icono dorado sobre el arco azul | 300 x 300 | PNG transparente |
| `icono-confirmacion.png` | Icono azul sobre el arco naranja | 300 x 300 | PNG transparente |

Si tu imagen es `.jpg` y el archivo original es `.png` (o al revés), cambia la extensión en `index.html`.
Si tu cinta ya trae el texto escrito, deja vacío `textoCinta` en `js/config.js`.

## 3. Cambiar textos y datos
Todo está en `js/config.js`: nombre, mensaje, **fecha y hora** (el día de la semana, número, mes y la cuenta regresiva se calculan solos), texto de dirección, enlace del mapa y número de WhatsApp para el botón CONFIRMAR.

## 4. Colores y tipografías
Variables al inicio de `css/estilos.css` (`--celeste`, `--azul`, `--naranja`, etc.). Las fuentes se cargan de Google Fonts, por lo que necesitan internet; sin conexión se usan fuentes de respaldo.

## Estructura
```
invitacion-web/
├── index.html
├── musica.mp3        <- (la agregas tú)
├── css/estilos.css
├── js/config.js      <- textos y datos
├── js/app.js
└── img/              <- tus imágenes
```
