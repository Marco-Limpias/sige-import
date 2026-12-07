# Instalador de Windows (.exe)

Este proyecto envuelve la app en una ventana de escritorio (Electron) y genera un instalador `SIGE-Costo-Importacion-Setup-1.0.0.exe`. Funciona sin internet y trae el PDF y el Excel incluidos.

Antes de compilar, abre `app/index.html` con el Bloc de notas, busca `const LIC={` y cambia `contact` por tu WhatsApp o correo de ventas. Las licencias se generan con el mismo `generador-licencias.html` de la versión web.

## Opción A: en tu PC con Windows
1. Instala Node.js LTS desde https://nodejs.org.
2. Abre la carpeta de este proyecto, escribe `cmd` en la barra de direcciones del Explorador y pulsa Enter.
3. Ejecuta `npm install` y luego `npm run dist`.
4. El instalador queda en la carpeta `dist/`.
Para probar sin instalar: `npm start`.

## Opción B: sin instalar nada (GitHub)
1. Crea una cuenta gratuita en https://github.com y un repositorio privado nuevo.
2. Sube todo el contenido de esta carpeta (incluida la carpeta oculta `.github`).
3. En la pestaña Actions, elige «Construir instalador de Windows» y pulsa Run workflow.
4. Al terminar (unos 5 minutos), descarga el instalador desde «Artifacts».

## Al entregar a clientes
- Windows mostrará «Windows protegió su PC» porque el instalador no está firmado. El cliente pulsa «Más información» y luego «Ejecutar de todas formas». Para evitarlo hace falta un certificado de firma de código, que se compra aparte y es de pago anual.
- Los datos (hojas e historial) se guardan en el equipo de cada cliente. Si desinstala y borra los datos de la app, se pierden.
- Para sacar una versión nueva, sube el número de `version` en `package.json` y vuelve a compilar. No hay actualización automática.
