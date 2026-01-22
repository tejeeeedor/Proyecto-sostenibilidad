// database.js - El cerebro de datos de Señor Raul
let db = {
    servers: [
        { name: "SRV-DB-01", ip: "192.168.1.50", status: "online", cpu: 20, hasError: false, log: [] },
        { name: "SRV-WEB-02", ip: "192.168.50.1", status: "online", cpu: 15, hasError: false, log: [] }
    ],
    users: [
        { name: "Raul", role: "administrador", dept: "IT" },
        { name: "Marta", role: "usuario", dept: "RRHH" }
    ],
    audit: []
};

// Función maestra para registrar TODO en la auditoría
function logAudit(user, action, success = true) {
    const time = new Date().toLocaleTimeString();
    const status = success ? 'OK' : 'DENIED';
    db.audit.unshift(`[${time}] [${status}] [${user.toUpperCase()}] ${action}`);
    // Esta función actualizará la pestaña de Auditoría automáticamente
    updateAuditUI(); 
}