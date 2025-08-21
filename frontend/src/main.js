// src/main.js

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Importa nossa função de inicialização do arquivo .js
import { initializeAuthService } from './services/authService.js';

// Chama a função para verificar o status de login
initializeAuthService();

const app = createApp(App)

app.use(router)

app.mount('#app')