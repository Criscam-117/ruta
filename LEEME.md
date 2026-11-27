# Ruta del Día

**Está en línea:** https://criscam-117.github.io/ruta/

## Instalarla en el móvil

Abre ese enlace en Chrome → menú **⋮** → **Instalar aplicación**
(o *Añadir a pantalla de inicio*). Queda con su icono y a pantalla completa.

Funciona sin cobertura. Solo necesita internet para situar códigos postales
nuevos en el mapa.

## Cómo se meten las paradas

**No hay cámara ni fotos.** Dos maneras:

- **Escribiendo**, una línea por parada: `Hauptstr. 14 50823 9:30`. La hora puede ir
  delante o detrás, y si no escribes la ciudad se pone sola la que tengas por defecto.
  Al dar a «Añadir» el cursor se queda donde está, así que vas seguido.
- **Pegando una lista** si ya la tienes en texto. Cada dirección necesita su código
  postal para que sepa dónde acaba una y empieza la siguiente.

## El orden

- **Por hora**: las citas con hora mandan, las que no tienen hora se encajan por el camino.
- **Por cercanía**: siempre la más próxima a donde estás, luego la más próxima a ésa.
- **Usar mi ubicación** coge el GPS. **Estoy aquí** en cada parada sirve cuando no sabes
  la dirección exacta donde estás.
- El orden que pongas a mano con las flechas **no se toca** hasta que pulses «Reordenar».
- Google Maps admite 10 puntos por enlace, así que con muchos clientes la ruta se parte
  en tramos de 9. Haces uno, pulsas «Tramo hecho» y carga el siguiente.

No cuenta el tráfico ni el tiempo de conducción: una cita apretada puede seguir
quedándote justa.

## Qué datos maneja (por si tienes que explicarlo)

- Se guarda **solo la calle, el número, el código postal y la hora**. Ni nombres de
  clientes, ni teléfonos, ni números de pedido: no hay ni dónde meterlos.
- Para ordenar por cercanía se consulta **solo «50667 Köln»** a OpenStreetMap: un
  distrito postal entero, no la dirección de nadie. Se puede poner en «dirección
  completa» (más preciso, pero entonces sí sale la dirección del cliente) o en «nada».
- Las paradas se guardan **solo en ese móvil**. Sin cuentas, sin servidor, sin copia
  en la nube. Cada móvil tiene las suyas.
- Los días viejos **se borran solos** (7 días de fábrica, ajustable a 1 o 30).
- **Borrar ahora todo lo guardado** deja el móvil limpio de golpe.

La app no fotografía nada y no manda nada a ningún servidor propio. Aun así, las
direcciones de clientes son datos de la empresa: si tu acuerdo de protección de datos
limita lo que puedes llevarte al móvil privado, eso sigue aplicando.

## Para cambiar algo más adelante

Los archivos están en esta carpeta y el repositorio es
https://github.com/Criscam-117/ruta

Se sube con:

    git add -A
    git commit -m "lo que has cambiado"
    git push

En un minuto está arriba, y los móviles que ya la tengan instalada **cogen la versión
nueva solos** la próxima vez que la abran con cobertura.
