# El Viaje — versión estática para GitHub Pages

Preparación de migración revisada el 9 de noviembre de 2026. No se han modificado DNS ni servicios de Google.

## Construir

Node.js 20 o posterior. Ejecutar `npm ci` y `npm run build`.
Publicar el contenido de `dist/` en la rama de GitHub Pages de un repositorio separado del de Interpretación del Patrimonio.

Las rutas `/`, `/consultoria/`, `/visitantes/` y `/comunidad/` tienen su propio archivo HTML. Se conservan WhatsApp, YouTube y las fuentes externas. No se incluye Express, Cloud Run, GCS, claves, pagos ni autenticación; las cuatro páginas públicas revisadas no los utilizan.

## Conectar el dominio después de verificar el despliegue

1. En Settings → Pages del nuevo repositorio, configurar `www.elviaje.cl` como Custom domain.
2. En Cloudflare, que ya administra los DNS de elviaje.cl, cambiar solo el CNAME de `www` de `el-viaje-por-chile.web.app` a `odonatelo.github.io` y revisar también el dominio raíz y las redirecciones existentes. Conservar MX, TXT y otros subdominios. No sustituir los servidores de NIC Chile.
3. Esperar validación del DNS, certificado y HTTPS, y comprobar las cuatro rutas y sus imágenes.
4. Solo después revisar si los servicios de Google pueden retirarse; pueden ser compartidos por otros proyectos.

YouTube y Google Fonts siguen siendo servicios externos. Migrar el alojamiento no elimina esas dependencias.


## Registro de evaluaciones de Destinos SMART

El selector usa las 346 comunas y los códigos CUT del catálogo territorial del mapa de calor (2026-Q3). Los contactos provienen de las páginas oficiales de las direcciones regionales de SERNATUR; los correos del directorio de 2020 se identifican como pendientes de confirmación de vigencia y cuentan con alternativa Turismo Atiende. La casilla Los Ríos se publica en Descubre Los Ríos, y La Araucanía en el protocolo regional 2026.

El formulario envía por HTTPS a un servicio de El Viaje alojado separadamente, con una base de datos D1 sin consulta anónima. La respuesta confirma el registro con una referencia única. Solo después se ofrece un correo prellenado para que el viajero lo revise y envíe; no se garantiza la entrega. El servicio valida territorio, etapa, valoración, comentario y consentimiento, y restringe los orígenes a elviaje.cl.

Administración privada: https://el-viaje-registro-destinos-smart.linenleaf6.chatgpt.site/admin. Requiere iniciar sesión con la cuenta autorizada de El Viaje; permite consultar, filtrar por región y exportar registros CSV.
