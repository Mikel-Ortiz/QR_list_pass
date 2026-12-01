# Asistencia del congreso con QR

App web para pasar lista en las ponencias magistrales. Se escanea el QR de cada asistente a la **entrada** y a la **salida**, y al final se descarga en Excel la lista de quienes cumplen el mínimo de ponencias (3 de 4 por defecto).

- **La app** (esta carpeta) vive gratis en **GitHub Pages**. Se abre en cualquier celular, tablet o computadora y se puede instalar como app.
- **Los datos** viven en una **Hoja de cálculo de Google** tuya, mediante un pequeño servicio de Apps Script.
- **El staff no necesita cuenta de nada**: entra con un **PIN de staff**. Tú entras con un **PIN de administración**.

| Archivo | Qué es |
|---|---|
| `index.html` | La app completa |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Para instalarla y para que abra sin internet |
| `apps-script/Codigo.gs` | El servicio que se pega en la Hoja de Google (no hace falta subirlo a GitHub) |

---

## 1. Crear la Hoja y el servicio (unos 10 minutos)

1. Entra a <https://sheets.new> con una **cuenta de Gmail personal**. Las cuentas institucionales a veces no permiten publicar servicios para "Cualquier persona". Ponle nombre a la hoja, por ejemplo *Asistencia congreso*.
2. Menú **Extensiones → Apps Script**. Borra lo que haya en el editor y pega todo el contenido de `apps-script/Codigo.gs`.
3. **Cambia los dos PIN** al inicio del archivo (`PIN_STAFF` y `PIN_ADMIN`). Usa algo que no se adivine fácil, por ejemplo `cicata-7319`. Guarda con el ícono del disco.
4. En la barra de arriba elige la función **`prepararHoja`** y pulsa **Ejecutar**. Google pedirá permisos:
   *Revisar permisos → tu cuenta → Configuración avanzada → Ir a … (no seguro) → Permitir.*
   El aviso aparece porque el script es tuyo y no está "verificado"; es normal. Al terminar, la hoja tendrá las pestañas *Inscritos*, *Registros* y *Config*.
5. Pulsa **Implementar → Nueva implementación**. En el engrane elige **Aplicación web** y configura:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**

   Pulsa **Implementar** y **copia la URL** que termina en `/exec`. Esa URL es la que conecta la app con tu hoja.

> "Cualquier persona" solo significa que la app puede comunicarse con el servicio. Sin el PIN correcto, el servicio no entrega ni guarda nada.

## 2. Publicar la app en GitHub Pages (unos 5 minutos)

1. En GitHub crea un repositorio **público** llamado, por ejemplo, `asistencia`. Con una cuenta gratuita, GitHub Pages requiere que sea público. El repositorio no contiene datos ni PIN.
2. **Add file → Upload files** y arrastra: `index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`. Pulsa **Commit changes**.
3. Ve a **Settings → Pages**. En *Build and deployment* elige **Deploy from a branch**, rama **main**, carpeta **/ (root)**, y pulsa **Save**.
4. Uno o dos minutos después, la app estará en `https://TU-USUARIO.github.io/asistencia/`.

## 3. Preparar el evento (administración)

1. Abre la app y conecta: pega la URL `/exec`, escribe el **PIN de administración** y ponle nombre a tu dispositivo.
2. **Ajustes**: escribe el nombre del evento y los títulos y días de las 4 ponencias. Ahí también eliges cuántas ponencias se necesitan (3) y qué cuenta como asistencia (entrada y salida, por defecto).
3. **Inscritos y QR → Elegir archivo de Excel**: marca las columnas que forman el nombre (por ejemplo *Nombre*, *Apellido paterno*, *Apellido materno*) y la del correo, y pulsa **Importar**. Si después vuelves a importar la lista actualizada, solo se agregan las personas nuevas.
4. Descarga los QR en el formato que prefieras:
   - **Gafetes (PDF)**: 8 por hoja carta, con nombre, QR y código, listos para imprimir y recortar.
   - **QR individuales (ZIP de PNG)** más **Lista con códigos (Excel)**: para mandar a cada quien su imagen por correo, por ejemplo con combinación de correspondencia.

## 4. Conectar al staff

1. En **Ajustes → Conectar los dispositivos del staff** aparece un **QR de conexión**.
2. Cada persona del staff lo escanea con la cámara de su celular, escribe el **PIN de staff** (díselo por separado) y le pone nombre a su dispositivo, por ejemplo *Puerta norte*.
3. Recomendado: en el navegador, **Agregar a pantalla de inicio** (Android o iPhone). Así queda como app y abre aunque no haya señal.

El staff solo ve la pantalla de **Escanear**. Resultados, inscritos y ajustes solo se ven con el PIN de administración.

## 5. El día del congreso

En cada ponencia, el staff elige **P1–P4** y **Entrada** o **Salida**, y escanea de una de tres formas:

- **Cámara**: pulsa *Activar cámara* y apunta al QR. Registra solo, con un pitido.
- **Lector QR USB o Bluetooth**: el más rápido para filas largas. Deja marcada la casilla *Mantener el cursor aquí*.
- **Escribir un apellido o el código**: para quien olvidó su gafete.

La tarjeta grande indica el resultado:

- **Verde**: registrado.
- **Amarillo**: ya estaba registrado, o tiene salida sin entrada.
- **Rojo**: código no encontrado.

**Si se va el internet**, la app sigue registrando y guarda todo en el dispositivo. Cuando vuelve la señal, envía lo pendiente; arriba se ve "*N por enviar*". Para eso, el dispositivo debe haberse conectado al menos una vez antes del evento.

**Al terminar**, entra a **Resultados → Descargar quienes cumplen (Excel)**. Si tocas una celda de la tabla, puedes corregir una entrada o salida. Todo queda también en la pestaña *Registros* de tu Hoja de Google: cada escaneo con fecha, hora y dispositivo.

## Antes del evento: ensayo

Haz una prueba con 5 o 10 personas y 2 o 3 celulares: importa, imprime una hoja de gafetes, escanea con cámara y con lector, y apaga el wifi de un celular para ver que los registros se envían después. Al terminar usa **Ajustes → Borrar todos los registros de asistencia**.

## Cambios y mantenimiento

- **Cambiar un PIN sin volver a implementar**: en Apps Script, ve a **Configuración del proyecto (engrane) → Propiedades de la secuencia de comandos** y agrega `PIN_STAFF` o `PIN_ADMIN` con el valor nuevo. Tienen prioridad sobre los del código. Los dispositivos tendrán que volver a conectarse con el PIN nuevo.
- **Si modificas `Codigo.gs`**: ve a **Implementar → Gestionar implementaciones → lápiz → Versión: Nueva versión → Implementar**. La URL `/exec` no cambia.
- **Si modificas `index.html`** en GitHub: cambia también el número de `VERSION` en `sw.js` (por ejemplo `asistencia-v2`) para que los dispositivos instalados reciban la actualización.
- **Privacidad**: la Hoja contiene nombres y correos. No la compartas públicamente e incluye un aviso de privacidad en el registro del congreso.
