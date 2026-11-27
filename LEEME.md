# Ruta del Día — subirla a internet

Son 4 archivos. Tienen que quedar **todos juntos en la misma carpeta**:

- `index.html` — la app
- `sw.js` — hace que funcione sin cobertura
- `manifest.webmanifest` — hace que se instale como app
- `icon.svg` — el icono

## Pasos (desde el PC, unos 10 minutos)

1. Entra en **github.com** y crea una cuenta si no tienes.
2. Arriba a la derecha, **+** → **New repository**.
3. Nombre: `ruta`. Marca **Public**. Dale a **Create repository**.
   Tiene que ser Public: con cuenta gratis, las privadas no se pueden publicar.
4. En la página que sale, pincha **uploading an existing file**.
5. Arrastra los 4 archivos. Abajo, **Commit changes**.
6. Pestaña **Settings** (arriba) → **Pages** (menú de la izquierda).
7. En *Source* elige **Deploy from a branch**; en *Branch* elige **main** y **/ (root)**. **Save**.
8. Espera un minuto y recarga. Arriba sale tu dirección:
   `https://TUUSUARIO.github.io/ruta/`

Ése es el enlace que les pasas a tus compañeros.

## En el móvil

Abrir el enlace en Chrome → menú **⋮** → **Instalar aplicación** (o *Añadir a pantalla de inicio*).

Pesa muy poco y funciona sin cobertura, salvo para situar códigos postales nuevos en el mapa.

## Cómo se meten las paradas

**No hay cámara ni fotos.** Dos maneras:

- **Escribiendo**, una línea por parada: `Hauptstr. 14 50823 9:30`. La hora puede ir delante o
  detrás, y si no escribes la ciudad se pone sola la que tengas de por defecto. Al dar a
  «Añadir» el cursor se queda donde está, así que vas seguido sin tocar nada más.
- **Pegando una lista** si ya la tienes en texto (Ajustes de la sección «Pegar una lista entera»).
  Cada dirección necesita su código postal para que sepa dónde acaba una y empieza otra.

## Qué datos maneja (por si tienes que explicarlo)

- Se guarda **solo la calle, el número, el código postal y la hora**. Ni nombres de clientes,
  ni teléfonos, ni números de pedido: no hay ni dónde meterlos.
- Para ordenar por cercanía hace falta saber dónde cae cada parada. De fábrica se consulta
  **solo «50667 Köln»** a OpenStreetMap: un distrito postal entero, no la dirección de nadie.
  Se puede poner en «dirección completa» (más preciso, pero entonces sí sale la dirección
  del cliente) o en «nada».
- Las paradas se guardan **solo en ese móvil**. No hay cuentas, ni servidor, ni copia en la nube.
- Los días viejos **se borran solos** (7 días de fábrica, ajustable a 1 o 30).
- **Borrar ahora todo lo guardado** deja el móvil limpio de golpe.

La app no fotografía nada, no manda nada a ningún servidor propio y no tiene cuentas.
Aun así, **las direcciones de clientes son datos de la empresa**: si tu acuerdo de protección
de datos limita lo que puedes llevarte al móvil privado, eso sigue aplicando. Si tienes dudas,
enséñale esta lista a tu responsable.

## Importante

- Tiene que ser `https://`. El GPS y el modo sin cobertura no funcionan en `http://`.
- Cada móvil guarda sus propias paradas. No se comparten, no hay servidor, no hay cuentas.
- Si cambias algo en los archivos, vuelve a subirlos a la misma carpeta de GitHub
  (**Add file** → **Upload files**) y en el móvil cierra la app y ábrela de nuevo.
