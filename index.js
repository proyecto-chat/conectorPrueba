import { io } from "socket.io-client";

const socket = io("http://localhost:5167");

// Escuchar evento de distancia
socket.on("ReceiveDistance", (message) => {
  console.log("Mensaje recibido:", message);
});

// Invocar evento al servidor
socket.emit("SendDistanceTraveled", {
  //idDriver: "68c0d7901523b0b6cc10dd67",
  idUser: "6892b0e55a7702c34f708a55",
  //locationStart: { Lat: 17, lng: 28 },
  //locationEnd: { Lat: 17, Lng: 28 },
  //priceTraveled: 30,
  distanceTraveled:1.5,
  typeUser:"client"
});
