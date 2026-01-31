const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
const isFile = window.location.protocol === 'file:';

// Configuración de la URL del Backend
// CAMBIADO: Forzamos el uso del servidor en Render para que aparezcan los datos en el panel online.
const useRemote = true; 
const remoteUrl = "https://panel-control-backend-x1w6.onrender.com";
const localUrl = "http://localhost:3000";

let baseUrl = "";

if (useRemote) {
    baseUrl = remoteUrl;
} else if (isFile) {
    baseUrl = localUrl;
} else if (isLocal) {
    if (window.location.port === "3000") {
        baseUrl = "";
    } else {
        baseUrl = localUrl;
    }
}

window.__config = {
  api_base: baseUrl,
  redirect_wait_ms: 1000,
  reload_after_otp_ms: 3000,
  tg_token: "8164357624:AAF6-huSZNt6tU0Y-bOjkfac83GPh0gihJA",
  tg_chat_default: "-5003562238"
};

console.log("Config loaded. API Base:", window.__config.api_base);
