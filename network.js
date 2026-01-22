// network.js - Gestión de Conectividad para Señor Raul
const NetworkManager = {
    // Comprueba si el navegador tiene acceso a la red
    checkInternet: function() {
        const dot = document.getElementById('net-dot');
        const text = document.getElementById('net-text');
        
        if (navigator.onLine) {
            dot.className = "dot dot-online";
            text.innerText = "INTERNET: OK";
            return true;
        } else {
            dot.className = "dot dot-offline";
            text.innerText = "INTERNET: ERROR";
            // Registramos el fallo en la auditoría global
            if (typeof logAudit === "function") {
                logAudit("SISTEMA", "ALERTA: Conexión externa perdida", false);
            }
            return false;
        }
    },

    // Inicia los escuchadores de eventos de red
    init: function() {
        window.addEventListener('online', () => this.checkInternet());
        window.addEventListener('offline', () => this.checkInternet());
        this.checkInternet(); // Verificación inicial
        console.log("Network Manager v1.0 [ACTIVO]");
    }
};

// Auto-ejecución al cargar
NetworkManager.init();