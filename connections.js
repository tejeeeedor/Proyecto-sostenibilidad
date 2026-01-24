// connections.js
const ConnectionManager = {
    connectUserToServer: function(userName, serverIp) {
        const user = db.users.find(u => u.name.toLowerCase() === userName.toLowerCase());
        const server = db.servers.find(s => s.ip === serverIp);
        
        // SI EL SERVIDOR ESTÁ OFFLINE, NO DEJA CONECTAR
        const isOffline = !server || server.status === 'offline' || server.hasError;

        if (!user) return { success: false, msg: "Error: Usuario no existe." };
        if (isOffline) return { success: false, msg: `ERROR: El nodo ${serverIp} no responde.` };

        user.connectedNode = serverIp; // Guardamos el enlace
        return { success: true, msg: `Conexión establecida: ${user.name} @ ${serverIp}` };
    }
};