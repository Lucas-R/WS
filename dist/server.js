import { WebSocketServer } from "ws";
const wss = new WebSocketServer({ port: 8080 });
wss.on("connection", (ws) => {
    console.log("Cliente conectado ✅");
    ws.on("message", (msg) => {
        console.log("Mensagem recebida:", msg.toString());
        ws.send(`Eco: ${msg}`);
    });
    ws.send("Conexão estabelecida com sucesso 🚀");
});
console.log("Servidor WebSocket rodando em ws://localhost:8080");
//# sourceMappingURL=server.js.map