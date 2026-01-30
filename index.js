import { app } from "./app.js";

const puerto = 3000

app.listen( puerto,function () {
    console.log(`Hola, escuchando desde el puerto: ${puerto}, enlace:
        http://localhost:${puerto}
        `);
    
})