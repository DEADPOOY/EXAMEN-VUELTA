
const red = require('node:net');

/*
require es para importar módulos y utilizar sus funcionalidades.

Node.js amplía JavaScript con módulos que permiten realizar tareas como:
- Redes: net.
- Archivos: fs.
- Sistema operativo: os.
- Lectura de terminal: readline.

El prefijo node: identifica explícitamente un módulo nativo.
*/

const HOST = '0.0.0.0';

// Acepta conexiones por cualquiera de las interfaces disponibles.

const PUERTO = 5000;

// Puerto en el cual recibirá conexiones.

const clientes = new Set();

// Set almacena elementos únicos (en este caso, sockets).

function obtenerFecha() {
    return new Date().toLocaleString('es-MX');
}

/*
- function: declara una función.
- obtenerFecha: nombre que elegimos.
- new Date(): obtiene la fecha y hora actuales.
- toLocaleString('es-MX'): convierte la fecha a texto con formato regional mexicano.
- return: devuelve el resultado.
*/

// Creación del servidor.

const server = red.createServer((socket) => {

    console.log('\n================================');
    console.log('     NUEVO CLIENTE CONECTADO');
    console.log('================================');

    clientes.add(socket);

    let buffer = '';

    // El buffer acumula los datos hasta encontrar un salto de línea.

    console.log(`Fecha de conexión: ${obtenerFecha()}`);
    console.log(`Clientes conectados: ${clientes.size}`);
    console.log(`IP del cliente: ${socket.remoteAddress}`);
    console.log(`Puerto del cliente: ${socket.remotePort}`);
    console.log(`IP del servidor: ${socket.localAddress}`);
    console.log(`Puerto del servidor: ${socket.localPort}`);

    // Recibir mensajes del cliente.

    socket.on('data', (data) => {

        buffer += data.toString();

        let separador;

        while ((separador = buffer.indexOf('\n')) !== -1) {

            const mensaje = buffer.substring(0, separador).trim();

            buffer = buffer.substring(separador + 1);

            if (mensaje.length > 0) {

                console.log(
                    `[${obtenerFecha()}] Mensaje recibido: ${mensaje}`
                );

                // Enviar el mensaje a los demás clientes.

                for (const otroCliente of clientes) {

                    if (otroCliente !== socket) {

                        otroCliente.write(mensaje + '\n');

                    }
                }
            }
        }
    });

    /*
    on registra un evento que queremos escuchar.
    'data' se activa cuando llegan datos.
    data contiene los bytes recibidos.
    toString() convierte los bytes a texto.
    buffer acumula los datos recibidos.
    indexOf('\n') busca el final de cada mensaje.
    while permite procesar varios mensajes completos.
    substring extrae el mensaje y conserva los datos restantes.
    */

    // Detectar cuando un cliente se desconecta.

    socket.on('close', () => {

        clientes.delete(socket);

        console.log(`[${obtenerFecha()}] Cliente desconectado`);
        console.log(`Clientes conectados: ${clientes.size}`);

    });

});

/*
createServer crea el servidor TCP.
socket representa la conexión individual con un cliente.
*/

// Iniciar el servidor.

server.listen(PUERTO, HOST, () => {

    console.log('================================');
    console.log('          SERVIDOR ACTIVO');
    console.log('================================');

    console.log(`Escuchando en ${HOST}:${PUERTO}`);
    console.log(`Fecha de inicio: ${obtenerFecha()}`);

});

/*
listen inicia el servidor.
PUERTO es el puerto donde escucha.
HOST es la dirección donde escucha.
La función callback se ejecuta cuando comienza
a escuchar correctamente.
*/
