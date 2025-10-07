import * as signalR from "@microsoft/signalr";
/*
 * * 68d7289be0429a307d8bfc95
 * 68d728c2e0429a307d8bfc96
 * */
// ---------------------------
// Configuración de usuario y viaje
// ---------------------------
const userId = "6892b0e55a7702c34f708a55";

const locationStart = { lat: 17, lng: 18 };
const locationEnd = { lat: 18, lng: 20 }; // Ojo: lng, no lang
const priceTraveled = 10;
const requestFindDriver = {
  locationStart: { Lat: 17, Lng: 18 },
  locationEnd: { Lat: 18, Lng: 20 },
  priceTraveled: 10,
};

// ---------------------------
// Crear conexión al Hub
// ---------------------------
const connection = new signalR.HubConnectionBuilder()
  .withUrl("http://localhost:5167/reservations") // Ruta del Hub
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
    await connection.invoke("SendDistanceTraveled", {
      idUser: userId,
      distanceTraveled: 1500,
      typeUser: "client",
      locality: "Ocotlan de Morelos, Oax., Mexico",
    });
  } catch (err) {
    console.error("Error al conectar:", err);
    setTimeout(startConnection, 5000); // Reintento en 5s si falla
  }
}

// ---------------------------
// Escuchar mensajes del servidor
// ---------------------------
connection.on("ReceiveDistance", async (message) => {
  console.log("Mensaje recibido:", message);

  try {
    // Invocar FindDriverAsync correctament
    requestFindDriver.fare = {
      idUser: message.idUser,
      fareInfo: message.fare,
    };
    console.log("metdo encontrar conductor");
    await connection.invoke("FindDriverAsync", requestFindDriver);
  } catch (err) {
    console.error("Error invocando FindDriverAsync:", err);
  }
});

// ---------------------------
// Manejo de reconexiones
// ---------------------------
connection.onreconnecting((error) => {
  console.warn("Reconectando...", error);
});

connection.on("CodeGenerate", (code) => {
  console.log(
    "\n===================== codigo de verificacion ===================",
  );
  console.log(code);
  console.log(
    "=================================================================",
  );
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
