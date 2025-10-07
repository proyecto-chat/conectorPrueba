import * as signalR from "@microsoft/signalr";
/*
 *  * 68d7289be0429a307d8bfc95
 * 68d728c2e0429a307d8bfc96
 * */
// ---------------------------
// Configuración de usuario y viaje
// ---------------------------
const userId = "68d72860e0429a307d8bfc94";

const locationStart = { Lat: 17, Lng: 18 };
const locationEnd = { Lat: 18, Lng: 20 }; // Ojo: lng, no lang
const priceTraveled = 10;

// ---------------------------
// Crear conexión al Hub
// ---------------------------
const connection = new signalR.HubConnectionBuilder()
  .withUrl("http://localhost:5000/reservations") // Ruta del Hub
  .withAutomaticReconnect()
  .build();

// ---------------------------
// Función para iniciar la conexión
// ---------------------------
async function startConnection() {
  try {
    await connection.start();
    console.log("Conectado al Hub ✅");

    // Registrar el usuario en el Hub
    await connection.invoke("RegisterUser", userId);

    // Enviar distancia inicial recorrida
  } catch (e) {
    console.log(e);
  }
}

// ---------------------------
// Escuchar mensajes del servidor
// ---------------------------
connection.on("ReceiveDriver", async (message) => {
  console.log("Mensaje recibido:", message);
  connection.invoke("AcceptTrip");
});

// ---------------------------
// Manejo de reconexiones
// ---------------------------
connection.onreconnecting((error) => {
  console.warn("Reconectando...", error);
});

connection.onreconnected((connectionId) => {
  console.log("Reconectado con connectionId:", connectionId);
});

connection.onclose((error) => {
  console.error("Conexión cerrada:", error);
  startConnection(); // Intentar reconectar
});

// ---------------------------
// Iniciar conexión
// ---------------------------
startConnection();
