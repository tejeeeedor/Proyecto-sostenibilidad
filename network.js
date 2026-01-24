// connections.js - Gestión de Sesiones Remotas (v2.0)
const ConnectionManager = {
    activeConnections: [],

    // Nueva estructura: connect [nombre] [ip]
    connectUserToServer: function(userName, serverIp) {
        // 1. Verificamos si el usuario existe en nuestra base de datos
        const userExists = db.users.find(u => u.name.toLowerCase() === userName.toLowerCase());
        // 2. Buscamos el servidor por IP
        const server = db.servers.find(s => s.ip === serverIp);
        // 3. Validamos el estado (Rango IP 192.168. y que no esté en reboot)
        const status = server ? validateIPStatus(server) : 'offline';

        if (userExists && status === 'online') {
            const entry = { 
                user: userExists.name, 
                ip: serverIp, 
                serverName: server.name,
                time: new Date().toLocaleTimeString() 
            };
            this.activeConnections.push(entry);
            
            // Registro detallado en la Auditoría Maestro
            logAudit(`CONEXIÓN: ${userExists.name} vinculado al nodo ${server.name} (${serverIp})`, true);
            return true;
        } else {
            // Si el usuario no existe o el servidor está fuera de rango/caído
            const reason = !userExists ? "Usuario no encontrado" : "Nodo inaccesible o IP inválida";
            logAudit(`FALLO: Intento de conexión (${userName} -> ${serverIp}). Motivo: ${reason}`, false);
            return false;
        }
    },

    // Devuelve la lista actual para el comando 'who'
    listConnections: function() {
        if (this.activeConnections.length === 0) return "No hay conexiones activas.";
        return this.activeConnections.map(c => `[${c.time}] ${c.user} -> ${c.serverName} (${c.ip})`).join('\n');
    }
};