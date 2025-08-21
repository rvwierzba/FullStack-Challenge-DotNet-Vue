<template>
    <main>
        <div v-if="activeAccount">
            <button @click="fetchBackendData" :disabled="isLoading">
                {{ isLoading ? 'Buscando dados...' : 'Buscar Dados do Backend' }}
            </button>

            <div v-if="userInfo">
                <h3>Informações do Usuário (do Backend)</h3>
                <p><strong>Nome:</strong> {{ userInfo.name }}</p>
                <p><strong>Tenant ID:</strong> {{ userInfo.tenantId }}</p>
            </div>

            <div v-if="tenantUsers.length > 0">
                <h3>Usuários do Tenant</h3>
                <ul>
                    <li v-for="user in tenantUsers" :key="user.id">{{ user.displayName }}</li>
                </ul>
            </div>
        </div>
        <p v-else>
            Por favor, faça login para buscar os dados.
        </p>
    </main>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
// A importação agora busca pelo nosso serviço em JS
import { activeAccount, login, logout } from '@/services/authService';
import { activeAccount, login, logout, getAccessToken } from '@/services/authService';
import axios from 'axios';

// Variáveis reativas para guardar os dados do backend
const userInfo = ref(null);
const tenantUsers = ref([]);
const isLoading = ref(false);

const fetchBackendData = async () => {
    isLoading.value = true;
    userInfo.value = null;
    tenantUsers.value = [];

    const token = await getAccessToken();
    if (!token) {
        alert("Não foi possível obter o token de acesso. Faça login novamente.");
        isLoading.value = false;
        return;
    }

    const headers = { Authorization: `Bearer ${token}` };
    const apiUrl = 'https://localhost:7123/api/TenantInfo'; // ATENÇÃO: Use a porta da sua API .NET

    try {
        // Faz as chamadas à API
        const userInfoRes = await axios.get(`${apiUrl}/user`, { headers });
        const tenantUsersRes = await axios.get(`${apiUrl}/users`, { headers });

        userInfo.value = userInfoRes.data;
        tenantUsers.value = tenantUsersRes.data;

    } catch (error) {
        console.error("Erro ao buscar dados do backend:", error);
        alert("Ocorreu um erro ao buscar os dados. Verifique o console.");
    } finally {
        isLoading.value = false;
    }
};
</script>

<style scoped>
/* Seus estilos... */
</style>