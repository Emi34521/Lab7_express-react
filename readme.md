# Lab7_express-react
## Express vs módulo `http` de Node.js
 
Al migrar el servidor original (construido con el módulo nativo `http`) a uno usando Express, se notan diferencias importantes en la forma de trabajar, aunque ambos logran el mismo resultado final.
 
### Manejo de rutas
 
Con `http`, el enrutamiento se hace manualmente: hay que inspeccionar `req.url` con una cadena de `if` o `switch` para decidir qué responder en cada ruta. Si la ruta no coincide con ningún caso, hay que escribir explícitamente la respuesta 404. Con Express, en cambio, se usan métodos como `app.get()` que asocian directamente una ruta a su función manejadora, haciendo el código más limpio y fácil de escalar. El 404 y otros errores también se pueden manejar de forma centralizada con middlewares.
 
### Construcción de respuestas
 
En `http`, enviar una respuesta implica llamar a `res.writeHead()` para establecer el código de estado y los encabezados, y luego `res.end()` con el cuerpo del mensaje. En Express esto se simplifica: métodos como `res.json()`, `res.send()` y `res.status()` agrupan esas acciones, reduciendo la cantidad de código repetitivo y el riesgo de olvidar cerrar la respuesta.

## Cómo correr los servidores
Primero debe de asegurarse de estar en la carpeta de cada parte, luego seguir los pasos.
### Parte 1: servidor express.js 
Ya en la carpeta de parte_1
```bash
node servidor_express.js
```
Luego abre el navegador en `http://localhost:8082`

Video de demostración: `https://youtu.be/1OT4VylAQ7w` 

### Parte 2:
Ya en la carpeta de parte_2
```bash
npm start
```
Luego abre el navegador en `http://localhost:3000`

video demostración: `https://youtu.be/GUVPWobofus` 