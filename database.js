const db = {
    defaults: {
        users: [
            { id: 1, name: "Raul", role: "administrador", dept: "IT", ip: "192.168.1.10", connectedNode: "192.168.1.50" },
            { id: 2, name: "Marta", role: "usuario", dept: "RRHH", ip: "192.168.1.11", connectedNode: "192.168.1.50" }
        ],
        servers: [
            { id: 1, name: "SRV-PROD-01", ip: "192.168.1.50", status: "online", cpu: 20, hasError: false }
        ]
    },
    users: [], servers: [], audit: [],

    init: function() {
        const savedData = localStorage.getItem('techvault_db');
        if (savedData) {
            try {
                const parsed = JSON.parse(savedData);
                this.users = parsed.users || [];
                this.servers = parsed.servers || [];
                this.audit = parsed.audit || [];
                this.users.forEach(u => { if(!u.ip) u.ip="192.168.1.100"; if(u.connectedNode===undefined) u.connectedNode=null; });
            } catch(e) { this.hardReset(); }
        } else { this.hardReset(); }
    },

    save: function() { localStorage.setItem('techvault_db', JSON.stringify({ users: this.users, servers: this.servers, audit: this.audit })); },

    hardReset: function() {
        this.users = JSON.parse(JSON.stringify(this.defaults.users));
        this.servers = JSON.parse(JSON.stringify(this.defaults.servers));
        this.audit = [`[SYSTEM] ${new Date().toLocaleTimeString()} - Reset de Fábrica completado.`];
        this.save();
        location.reload();
    },

    logCommand: function(userName, commandStr) {
        const time = new Date().toLocaleTimeString();
        this.audit.unshift(`[${time}] [${userName}] CMD: ${commandStr}`);
        if(this.audit.length > 50) this.audit.pop();
        this.save(); if (typeof render === "function") render();
    },

    addUser: function(name, ip, role, dept, adminName) {
        this.users.push({ id: Date.now(), name: name.trim(), ip: ip.trim(), role, dept, connectedNode: null });
        this.audit.unshift(`[${new Date().toLocaleTimeString()}] [${adminName}] CREAR: Usuario ${name}`);
        this.save(); if (typeof render === "function") render();
    },

    configureUser: function(id, newIp, newGw, adminName) {
        const u = this.users.find(x => x.id === id);
        if(u) {
            u.ip = newIp.trim();
            u.connectedNode = newGw.trim() || null;
            this.audit.unshift(`[${new Date().toLocaleTimeString()}] [${adminName}] EDIT: Red ${u.name} (IP:${u.ip})`);
            this.save(); if (typeof render === "function") render();
        }
    },

    addServer: function(name, ip, userName) {
        const cleanIp = ip.trim();
        const cleanName = name.trim().toUpperCase();
        const isValid = cleanIp.startsWith("192.168.");
        this.servers.push({
            id: Date.now(), name: cleanName, ip: cleanIp,
            status: isValid ? "online" : "offline", cpu: isValid ? 10 : 0, hasError: !isValid
        });
        this.audit.unshift(`[${new Date().toLocaleTimeString()}] [${userName}] CREAR: Servidor ${cleanName}`);
        this.save(); if (typeof render === "function") render();
    },

    updateNodeIP: function(id, newIp, userName) {
        const s = this.servers.find(x => x.id === id);
        if(s) {
            const oldIp = s.ip;
            s.ip = newIp.trim();
            s.status = s.ip.startsWith("192.168.") ? 'online' : 'offline';
            s.hasError = !s.ip.startsWith("192.168.");
            this.users.forEach(u => { if(u.connectedNode === oldIp) u.connectedNode = s.ip; });
            this.audit.unshift(`[${new Date().toLocaleTimeString()}] [${userName}] EDIT: IP Server ${oldIp} -> ${s.ip}`);
            this.save(); if (typeof render === "function") render();
        }
    },

    removeEntity: function(type, id, userName) {
        const time = new Date().toLocaleTimeString();
        if(type === 'server') {
            const s = this.servers.find(x => x.id === id);
            this.servers = this.servers.filter(x => x.id !== id);
            this.users.forEach(u => { if(u.connectedNode === s?.ip) u.connectedNode = null; });
            this.audit.unshift(`[${time}] [${userName}] BORRAR: Servidor ${s?.name}`);
        } else {
            const u = this.users.find(x => x.id === id);
            this.users = this.users.filter(x => x.id !== id);
            this.audit.unshift(`[${time}] [${userName}] BORRAR: Usuario ${u?.name}`);
        }
        this.save(); if (typeof render === "function") render();
    }
};

db.init();