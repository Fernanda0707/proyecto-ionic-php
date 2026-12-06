# Nail Studio — Integración final y auditoría técnica del código con IA

**Fecha:** 29 de noviembre de 2026  
**Rama:** `feat/nail-salon-booking`  
**Ámbito:** aplicación Ionic/Angular, PHP/MariaDB, geolocalización, conectividad, reglas y documentación.

## 1. Aplicación integrada
- **Cliente:** Ionic + Angular, registro/login, catálogo, citas, perfil, fotos de inspiración, GPS, monitor de red, motor de contexto.
- **Servidor:** API REST `api/nails.php` / `api/config.php`, MariaDB `api/nail_salon.sql`.
- **Modo desconectado:** caché local de datos consultados y sincronización manual de notas; **no** se crean citas sin confirmación de la API.
- **Integración de contexto:** `evaluarContexto` utiliza disponibilidad de coordenadas + indicador de red, restringe enlaces de Maps en el contexto real; selector R1/R2/R3 es simulación para validación de reglas.
- **Estado:** integración **en código del repositorio**; no implica que se haya generado APK ni probado el sistema completo en un teléfono.

## 2. Lista de pruebas realizadas y estado
| ID | Prueba | Evidencia/resultado | Estado |
|---|---|---|---|
| P01 | `npm run build` de versiones anteriores del proyecto | La estudiante reportó compilación exitosa en conversaciones previas; no corresponde a este commit | Histórico |
| P02 | API GET `services` con PHP/MySQL | La estudiante mostró respuesta JSON `status: success` | Histórico |
| P03 | Registro/login con PHP iniciado | La estudiante confirmó que pudo entrar después de reparar CORS | Histórico |
| P04 | Geolocalización web (latitud, longitud y precisión) | Captura de la estudiante con coordenadas visibles | Histórico |
| P05 | Reglas R1 con GPS+red | Caso unitario implementado en `reglas-contexto.spec.ts` | Pendiente ejecutar |
| P06 | Reglas R2 con GPS sin red | Caso unitario implementado | Pendiente ejecutar |
| P07 | Reglas R3 sin GPS con red | Caso unitario implementado | Pendiente ejecutar |
| P08 | Prioridad R3 sin GPS ni red | Caso unitario implementado | Pendiente ejecutar |
| P09 | Revisión de código: enlaces reales sujetos a `decisionReal` | Verificado por inspección de `salon.page.html` | Estática |
| P10 | Revisión de código: sesión y limpieza caché | Corregidos en esta auditoría; validación de código pendiente | Estática |
| P11 | CRUD POST/PUT/PATCH/DELETE, sincronización, sensor de red, multimedia, permisos denegados | Casos de prueba definidos; no se dispone de resultados completos verificables | Pendiente |
| P12 | `npm run build`, prueba Android/APK, `npm audit` y lint | No ejecutados por el asistente en el equipo de la estudiante | Pendiente |

**Reproducir:**
```powershell
cd D:\Proyectos\NailStudioNuevo
git pull origin feat/nail-salon-booking
npm install
npm run build
npx ng test --watch=false --browsers=ChromeHeadless
```
Si ChromeHeadless no está disponible, las pruebas automáticas requieren configurar navegador o ejecutarse en el entorno del curso. No afirmar «todas aprobaron» sin salida real.

## 3. Tabla de errores encontrados
| ID | Problema | Causa observada | Severidad | Corrección / estado |
|---|---|---|---|---|
| E01 | Registro sin conexión desde Ionic | CORS no incluía el puerto real del servidor de desarrollo | Alta | **Corregido antes**, configuración flexible para localhost; validado por la estudiante |
| E02 | La sección Ubicación no aparecía / aparecía duplicada | Plantilla HTML faltante y posterior duplicación | Media | **Corregido antes** en `salon.page.html` |
| E03 | Error TS2322: `Position \| GeolocationPosition` | Mezcla de tipos de Capacitor y DOM | Alta | **Corregido antes**, tipo inferido desde la tarea |
| E04 | GPS quedaba mostrando «Obteniendo ubicación…» | Estado no actualizado reactivamente después de callback | Alta | **Corregido antes**, Angular signals; la estudiante confirmó coordenadas |
| E05 | CORS localhost/127.0.0.1 usa un escape complejo | Expresión regular anterior confusa y susceptible de coincidencia incorrecta | Media | **Corregido ahora** utilizando `127[.]0[.]0[.]1` |
| E06 | Caché de citas y cola de notas permanecían tras logout | `localStorage` no se limpiaba al cerrar sesión | Media | **Corregido ahora**, elimina datos de la cuenta activa al salir |
| E07 | `/salon` accesible sin sesión local | Ruta sin `canActivate` | Media | **Corregido ahora**, guard local; el control real de permisos sigue siendo el backend |
| E08 | `package.json` y `package-lock.json` no coinciden para geolocation | El paquete se añadió después del último lockfile confirmado | Media | **Pendiente**: `npm install` y subir lockfile generado, para permitir `npm ci` |
| E09 | APK utiliza `http://localhost:8000` | En móvil localhost no es el ordenador | Alta móvil | **Pendiente**, API en IP/HTTPS alcanzable, CORS y configuración Android |
| E10 | API heredada en `api/users.php` y `api/login.php` | Endpoints de prácticas anteriores; posible exposición sin controles equivalentes | Alta producción | **Pendiente**, eliminar/proteger antes de publicar |
| E11 | Sincronización offline no detecta conflictos de edición | Cola simple de notas sin versión del registro | Media | **Pendiente**, resolver conflictos/versionado para producción |
| E12 | Almacenamiento de token en `sessionStorage` y citas en `localStorage` | Diseño de prototipo web, no almacenamiento nativo cifrado | Alta producción | **Pendiente** para versión final comercial |
| E13 | Texto de algunos servicios con caracteres `??` | Importación SQL con codificación incorrecta observada en ejecución | Baja | **Pendiente**: restaurar datos de acentos con UTF-8, sin alterar registros de usuarios |
| E14 | PATCH notas idénticas puede responder 404 | `rowCount()` puede devolver 0 si no hay cambio efectivo | Baja | **Pendiente**: refinar comprobación de existencia |
 
## 4. Correcciones aplicadas en esta auditoría
1. **Cierre de sesión seguro a nivel prototipo:** eliminar caché de citas y cambios pendientes para la cuenta activa.
2. **Control de navegación:** `/salon` requiere sesión almacenada; la API valida token para operaciones protegidas.
3. **CORS local:** regex con puntos literales explícitos.
4. **Pruebas unitarias:** cuatro casos de las tres reglas, incluyendo prioridad de R3.

No se han modificado ni borrado las cuentas de MariaDB. La aplicación no debe considerarse segura para producción sin resolver pendientes E08–E14.

## 5. Código generado con apoyo de IA
Se elaboraron con ayuda de ChatGPT y posteriormente se revisaron:
- `api/nails.php`, `api/config.php` y `api/nail_salon.sql` (API, autenticación, tablas).
- `src/app/services/nail-api.service.ts` (Axios, CRUD, caché, sincronización).
- `src/app/services/ubicacion.service.ts` (GPS y permisos).
- `src/app/services/estado-red.service.ts` (Web APIs de red).
- `src/app/services/reglas-contexto.ts` (reglas y decisiones).
- `src/app/pages/salon/salon.page.ts` y `.html` (integración de pantallas).
- `docs/*` relativos a arquitectura, GPS, sensor, contexto y auditoría.

La IA propuso y escribió fragmentos, pero su corrección no se debe presumir; el examen requiere explicar y validar cada módulo.

## 6. Ejemplo real de código incorrecto sugerido por IA
**Versión incorrecta:**
```typescript
let resultado: GeolocationPosition;
resultado = await Promise.race([tarea, limite]);
```
El compilador devolvió:
```text
TS2322: Type 'Position | GeolocationPosition' is not assignable to type 'GeolocationPosition'.
Property 'toJSON' is missing in type 'Position'.
```
**Corrección aplicada en el repositorio:**
```typescript
let resultado: Awaited<typeof tarea>;
resultado = await Promise.race([tarea, limite]);
```
**Por qué:** el plugin Capacitor retorna `Position`, mientras el navegador retorna `GeolocationPosition` (que exige `toJSON`). El tipo inferido permite manejar la unión real de ambos sin afirmar falsamente que son iguales. Luego, Angular signals corrigieron un problema adicional de actualización del indicador de GPS.

## 7. Escenarios de aceptación recomendados (marcar solo después de probar)
- [ ] Compilación Angular limpia tras `git pull`
- [ ] Registro, login, logout y rechazo de acceso a `/salon` sin sesión
- [ ] GET catálogo; POST crear; PUT reprogramar; PATCH notas; DELETE cancelar
- [ ] Cortar PHP; visualizar caché; guardar una nota offline y sincronizar
- [ ] Galería: agregar y quitar imagen
- [ ] GPS: conceder, rechazar y recuperar permisos
- [ ] Red: conectada, desconectada, reconectada
- [ ] Escenarios R1, R2 y R3 con capturas
- [ ] Revisión del lockfile y `npm audit`
- [ ] APK / prueba en teléfono si la entrega lo exige

## Conclusión
El proyecto integra módulos del curso en una única aplicación con repositorio auditable. Se registraron errores históricos reales, correcciones de esta auditoría y riesgos pendientes. **La inspección de código no reemplaza pruebas de ejecución**: las casillas anteriores deben completarse con resultados o capturas reales.

## 8. Ejecución reportada por la estudiante el 29 de noviembre de 2026
- **Compilación:** `npm run build` → `Application bundle generation complete` (12.124 s). **Aprobada en el equipo de la estudiante.**
- **Pruebas automáticas:** `npx ng test --watch=false --browsers=ChromeHeadless` → **fallaron antes de ejecutar tests** por error de compilación `TS2305: Module '@ionic/angular' has no exported member 'IonicModule'` en `src/app/tab1/tab1.page.ts:4:9`.
- **Corrección posterior aplicada:** reemplazado `IonicModule` por imports individuales de componentes standalone usados por `tab1.page.html`.
- **Pendiente:** volver a ejecutar pruebas para saber si surgen otros errores o si finalizan correctamente. No se presentan pruebas unitarias como aprobadas hasta ver un reporte real.

## 9. Resultado confirmado de las pruebas automatizadas (29 de noviembre de 2026)
**Evidencia:** salida de PowerShell compartida por la estudiante desde `D:\\Proyectos\\NailStudioNuevo`.

**Comando ejecutado:**
```powershell
npx ng test --watch=false --browsers=ChromeHeadless
```

**Resultados observados:**
```text
Application bundle generation complete. [1.939 seconds]
Chrome Headless 149.0.0.0 (Windows 10): Executed 11 of 11 SUCCESS
TOTAL: 11 SUCCESS
```

**Conclusión:** suite de 11 pruebas **aprobada** en el equipo de la estudiante, tras corregir el error de importación `IonicModule` en `src/app/tab1/tab1.page.ts`. Esto verifica la suite automatizada existente, incluyendo los casos de reglas contextuales, pero **no** verifica por sí mismo todos los endpoints PHP/MariaDB, conectividad móvil, compilación APK ni escenarios manuales. Las entradas históricas P05–P08 y P12 deben leerse considerando esta evidencia posterior: los casos unitarios ya se ejecutaron con éxito; APK y revisión de dependencias siguen pendientes.
