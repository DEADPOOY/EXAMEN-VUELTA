EXAMEN PRÁCTICO DE SISTEMAS DISTRIBUIDOS


Desarrollo de un sistema de comunicación cliente-servidor mediante sockets
TCP.

solucion del ejercicio hecho con java script y node.js

Condiciones generales
• Dirección IP de libre elección.
• Puerto TCP 5000 obligatorio.
• Uso de bibliotecas nativas del lenguaje seleccionado.
• Comunicación mediante sockets TCP.
• Comunicación bidireccional.
• Identificación automática de IP y puertos de origen y destino.
• Registro de fecha y hora de las comunicaciones.
• Mínimo dos clientes conectados simultáneamente.
• Intercambio de mensajes entre clientes a través del servidor.
• Visualización del número de clientes activos.
• Demostración funcional y explicación del código desarrollado.

Modalidad: Individual.
Duración: 1 hora con 40 minutos.
Valor: 100 puntos.
El alumno deberá seleccionar el lenguaje de programación que considere adecuado
para resolver el problema


# problema

esto es de la conexion a un cliente servidor y que aparte dos usuarios puedan comunicarse entre si por
el servidor

primero hariamos la creacion del

- servidor

esto lo que vamos a hacer es que se conecte al puerto 5000 acepte mensajes de clientes y los distribuye a los demas 

despues tenemos que hacer lo que es directamente lo que usara

- el_usuario

el usuario tendra la capacidad de enviar mensajes y recibir los enviados por otros usuarios

- lo que nos puede dar problemas

el serivdor no debe caerse con cada nuevo usuario que tenga comunicacion bidireccional
que sepa cuando alguien se desconecta y conecta para actualizar el contador
identificar comunicaciones


Primero creamos nuestro servidor TCP utilizando createServer() del módulo net. Cada vez que un cliente se conecta, recibimos un socket que representa su conexión individual.

Guardamos los sockets en un Set para administrar varios clientes simultáneamente y conocer cuántos están conectados.

Cuando un cliente envía un mensaje, el servidor lo recibe mediante el evento data. Utilizamos un buffer para acumular los datos y reconstruir los mensajes completos, identificando su final mediante un salto de línea.

Una vez reconstruido el mensaje, utilizamos un ciclo for para recorrer los clientes conectados y distribuirlo mediante write(), excepto al cliente que lo envió.

Finalmente, cuando un cliente se desconecta, se activa el evento close, eliminamos su socket mediante delete() y actualizamos el contador con size.

De esta manera conseguimos una comunicación TCP entre múltiples clientes a través de un servidor central.