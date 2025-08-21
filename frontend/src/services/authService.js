// src/services/authService.js

import { PublicClientApplication } from "@azure/msal-browser";
import { msalConfig } from "../authConfig"; // Importa sua configuração
import { ref } from "vue"; // Importa a reatividade do Vue

// Inicializa a instância principal do MSAL
export const msalInstance = new PublicClientApplication(msalConfig);

// Variável reativa para armazenar as informações da conta.
// Em JS, inicializamos como null sem especificar o tipo.
export const activeAccount = ref(null);

// Função chamada quando o app carrega
export const initializeAuthService = async () => {
    await msalInstance.handleRedirectPromise();
    const accounts = msalInstance.getAllAccounts();
    if (accounts.length > 0) {
        activeAccount.value = accounts[0];
    }
};

// Nossa função de login
export const login = async () => {
    try {
        const response = await msalInstance.loginPopup({
            scopes: ["User.Read"],
        });
        if (response.account) {
            activeAccount.value = response.account;
        }
    } catch (error) {
        console.error("Falha no login:", error);
    }
};

// Nossa função de logout
export const logout = async () => {
    if (activeAccount.value) {
        try {
            await msalInstance.logoutPopup({
                account: activeAccount.value,
            });
            activeAccount.value = null; // Limpa o estado
        } catch (error) {
            console.error("Falha no logout:", error);
        }
    }
};

// Nova função para obter o token de acesso
export const getAccessToken = async () => {
    if (!activeAccount.value) {
        // Se não há usuário, não há como pegar o token
        return null;
    }

    const request = {
        scopes: ["api://SEU_CLIENT_ID_AQUI/access_as_user"], // O mesmo scope da sua API!
        account: activeAccount.value,
    };

    try {
        // Tenta pegar o token silenciosamente (sem pop-up)
        const response = await msalInstance.acquireTokenSilent(request);
        return response.accessToken;
    } catch (error) {
        console.warn("Falha ao adquirir token silenciosamente, tentando com pop-up:", error);
        try {
            // Se falhar, tenta com pop-up (ex: sessão expirou)
            const response = await msalInstance.acquireTokenPopup(request);
            return response.accessToken;
        } catch (popupError) {
            console.error("Falha ao adquirir token com pop-up:", popupError);
            return null;
        }
    }
};