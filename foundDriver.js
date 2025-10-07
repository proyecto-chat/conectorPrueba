import * as signalR from "@microsoft/signalr";

// ---------------------------
// Configuración de usuario y viaje
// ---------------------------
const userId = "68d72860e0429a307d8bfc94";

const locationStart = { Lat: 17, Lng: 18 };
const locationEnd = { Lat: 18, Lng: 20 }; // Ojo: Lng
const priceTraveled = 10;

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
    console.log("Usuario registrado:", userId);

    // Invocar búsqueda de conductor
    await connection.invoke(
      "FindDriverAsync",
      userId,
      locationStart,
      locationEnd,
      priceTraveled,
    );
    console.log("FindDriverAsync invocado correctamente ✅");
  } catch (err) {
    console.error("Error:", err);
  }
}

// ---------------------------
// Escuchar mensajes del servidor
// ---------------------------
connection.on("ReceiveMessage", (message) => {
  console.log("Mensaje recibido:", message);
});

// ---------------------------
// Iniciar conexión
// ---------------------------
startConnection();
