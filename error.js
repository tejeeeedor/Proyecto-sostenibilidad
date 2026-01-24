const ChaosEngine = {
    // Lista de errores técnicos para dar variedad
    errorTypes: [
        "KERNEL_PANIC: Fatal exception in interrupt",
        "SEGMENTATION_FAULT: Core dump generated",
        "DDOS_ATTACK: Traffic overflow detected",
        "DISK_IO_ERROR: Sector read failure in /dev/sda1",
        "MEMORY_LEAK: OOM Killer terminated process",
        "POWER_FAILURE: UPS Battery critical",
        "OVERHEATING: Thermal throttling active"
    ],

    // Contador interno para asegurar que pasen cosas
    ticksSinceLastCrash: 0,

    tick: function() {
        // Buscamos víctimas: Servidores que estén ONLINE y SANOS
        const targets = db.servers.filter(s => s.status === 'online' && !s.hasError);
        
        // Si no hay servidores vivos, no hacemos nada
        if (targets.length === 0) return null;

        this.ticksSinceLastCrash++;

        // LÓGICA DE CAOS MEJORADA:
        // 1. Random: 10% de probabilidad cada segundo.
        // 2. Garantía: Si han pasado 30 segundos (ticks) sin fallos, forzamos uno.
        const isRandomCrash = Math.random() < 0.10;
        const isGuaranteedCrash = this.ticksSinceLastCrash >= 30;

        if (isRandomCrash || isGuaranteedCrash) {
            // Elegimos una víctima al azar
            const victim = targets[Math.floor(Math.random() * targets.length)];
            
            // Ejecutamos la destrucción
            this.breakNode(victim);
            
            // Reiniciamos el contador de garantía a 0
            this.ticksSinceLastCrash = 0;
            
            return victim; // Devolvemos quién ha caído para la alerta
        }

        return null; // Todo tranquilo por ahora...
    },

    breakNode: function(server) {
        server.hasError = true;
        server.status = 'offline'; // Caída inmediata visual
        server.cpu = 0; // Muerto no consume CPU
        
        // Asignamos un error técnico aleatorio de la lista
        server.errorMsg = this.errorTypes[Math.floor(Math.random() * this.errorTypes.length)];
        
        // Dejamos constancia en la Auditoría
        const time = new Date().toLocaleTimeString();
        db.audit.unshift(`[${time}] [ALERTA] ${server.name} CAÍDO: ${server.errorMsg}`);
        db.save();
    },

    // Lógica de reparación (Paso 1 del arreglo)
    repairNode: function(ip) {
        const s = db.servers.find(srv => srv.ip === ip);
        
        if (!s) return { ok: false, msg: "IP no encontrada en la red." };
        if (!s.hasError) return { ok: false, msg: "El sistema no detecta errores de software." };

        // REPARACIÓN PARCIAL
        s.hasError = false;        // Quitamos el error crítico
        s.errorMsg = null;         // Limpiamos el mensaje
        s.pendingRestart = true;   // AVISO: Requiere reinicio para volver a estar ONLINE
        
        db.save();
        return { ok: true, msg: "Integridad verificada. ADVERTENCIA: Se requiere REBOOT para aplicar." };
    }
};