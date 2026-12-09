const red = require('node:net');
const leer = require('node:readline')

const HOST = '127.0.0.1';

// porque 127.0.0.1 porque esto es conocido como loop back o conocida como localhost significa que el clinte busca el server en la misma pc

const PUERTO = 5000;

const lr = leer.createInterface({

    input: process.stdin,
    output: process.stdout

});

/*

- readline.createInterface(): crea el mecanismo de lectura.
- input: indica de dónde vienen los datos.
- process.stdin: representa la entrada estándar, normalmente tu teclado.
- output: indica dónde se muestra la información.
- process.stdout: representa la salida estándar, normalmente tu terminal.


*/

// crear conexion con el servidor
const cliente = red.createConnection({host:HOST, port:PUERTO},() => {

    console.log('conectado a servidor');
    console.log('escirbe algo');

});

/*
JavaScript permite que tus variables tengan nombres en español, pero no puedes traducir arbitrariamente las propiedades que exige una biblioteca.
*/

// recibir mensajes del servidor
cliente.on('data', (data) => {

    const mensaje = data.toString();
    console.log(mensaje)

});

lr.on('line', (mensaje) => {

    cliente.write(mensaje + '\n');

});

cliente.on('error', (error) => {

    console.log(`Error de conexión: ${error.message}`);
    lr.close();

});

cliente.on('end', () => {

    console.log('El servidor cerró la conexión');
    lr.close();

});


/*
"socket.on('data') permite escuchar los datos que llegan desde un cliente. Cuando se reciben, se ejecuta la función flecha y los datos se almacenan en data. Como llegan en formato Buffer, utilizamos toString() para convertirlos a texto y poder procesarlos."
*/