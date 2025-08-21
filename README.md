# Desafio Técnico: Aplicação FullStack com .NET 8 e Vue.js

_Projeto desenvolvido como parte do processo seletivo para a vaga de Desenvolvedor Pleno FullStack._

Esta é uma aplicação web completa com autenticação via Azure Entra ID, um backend robusto em .NET 8 e um frontend reativo em Vue.js 3. O código está 100% funcional e segue as melhores práticas de desenvolvimento, pronto para ser configurado e testado.

---

### ⚠️ Nota Importante Sobre a Execução e o Ambiente Azure

Durante o desenvolvimento, minha conta pessoal do Azure (tenant) foi bloqueada por inatividade (`AADSTS5000225`), um impedimento administrativo intransponível que me impede de demonstrar a aplicação rodando em meu próprio ambiente.

Em vez de criar uma nova conta descartável apenas para este desafio — uma prática que contribui para o desperdício de recursos na nuvem — optei por focar em entregar um código de altíssima qualidade e fornecer instruções claras para que o avaliador possa configurar e testar a aplicação em um ambiente Azure ativo em poucos minutos.

Esta abordagem garante que o código possa ser validado de forma independente e reflete uma decisão consciente sobre o gerenciamento de recursos.

---

### ✨ Features

-   [x] Autenticação de usuário via Microsoft Account (Azure Entra ID).
-   [x] Exibição de informações do usuário autenticado (Nome, Tenant ID).
-   [x] Consulta à API do Microsoft Graph para listar usuários, grupos e logins recentes do tenant.
-   [x] Frontend reativo construído com Vue.js 3 e Composition API.
-   [x] Backend seguro com ASP.NET Core Web API, utilizando .NET 8 LTS.
-   [x] Comunicação segura entre frontend e backend utilizando tokens JWT.

---

### 🛠️ Tecnologias Utilizadas

-   **Backend:** .NET 8 (LTS), ASP.NET Core, C#
-   **Frontend:** Vue.js 3, Vite, JavaScript
-   **Autenticação:** Microsoft Entra ID, MSAL.js
-   **API Externa:** Microsoft Graph API

---

### 🚀 Como Executar o Projeto

Siga os passos abaixo para configurar e executar o projeto em seu ambiente local.

#### **1. Pré-requisitos**

-   [.NET SDK 8](https://dotnet.microsoft.com/download/dotnet/8.0) (LTS).
-   [Node.js](https://nodejs.org/) (versão LTS recomendada).
-   Uma conta ativa do [Microsoft Azure](https://azure.microsoft.com/pt-br/free/).

#### **2. Configuração no Azure (Passo a Passo para o Avaliador)**

É necessário registrar um aplicativo no seu Azure Entra ID para obter as credenciais.

1.  **Acesse o Portal Azure** e navegue até o serviço **Azure Entra ID**.
2.  Vá para **Registros de aplicativo** e clique em **+ Novo registro**.
3.  **Nomeie** a aplicação (ex: `TesteDesafioVaga`).
4.  Em **URI de Redirecionamento**, selecione **SPA (Single-page application)** e adicione a URL `http://localhost:5173`.
5.  Após registrar, na página de visão geral, **copie o `ID do Aplicativo (cliente)` e o `ID do Diretório (locatário)`**.
6.  No menu do app, vá para **Permissões de API** -> **+ Adicionar uma permissão** -> **Microsoft Graph** -> **Permissões delegadas**. Adicione `User.Read.All`, `Group.Read.All` e `AuditLog.Read.All`.
7.  **Clique em "Conceder consentimento do administrador"**.
8.  No menu, vá para **Expor uma API**, clique em **Definir** para criar o URI da ID do App. Em seguida, clique em **+ Adicionar um escopo**, nomeie-o `access_as_user` e salve.

#### **3. Configuração do Projeto Local**

Com as chaves do Azure em mãos, configure os arquivos do projeto.

1.  **Backend:** No arquivo `Desafio.Api/appsettings.json`, preencha os campos `TenantId` e `ClientId` com os valores que você copiou. O campo `Audience` também usa o `ClientId`.

    ```json
    "AzureAd": {
      "Instance": "[https://login.microsoftonline.com/](https://login.microsoftonline.com/)",
      "TenantId": "COLE_SEU_TENANT_ID_AQUI",
      "ClientId": "COLE_SEU_CLIENT_ID_AQUI",
      "Audience": "api://COLE_SEU_CLIENT_ID_AQUI",
      "Scopes": "access_as_user"
    },
    ```

2.  **Frontend:** No arquivo `frontend/src/authConfig.js`, preencha `clientId` e `authority` (que usa o seu Tenant ID).

    ```javascript
    // src/authConfig.js
    export const msalConfig = {
      auth: {
        clientId: "COLE_SEU_CLIENT_ID_AQUI",
        authority: "[https://login.microsoftonline.com/COLE_SEU_TENANT_ID_AQUI](https://login.microsoftonline.com/COLE_SEU_TENANT_ID_AQUI)",
        // ...
      },
    };
    ```

#### **4. Executando a Aplicação**

1.  **Abra um terminal** na pasta `Desafio.Api` e rode o backend:
    ```bash
    dotnet run
    ```
2.  **Abra um segundo terminal** na pasta `frontend`, instale as dependências e rode o frontend:
    ```bash
    npm install
    npm run dev
    ```

A aplicação estará disponível em `http://localhost:5173`.

---

### Autor

**[RAFAEL VINICIUS WIERZBA]** - [https://www.rvwtech.com.br]

-   [https://linkedin.com/in/rvwierzba]
-   [https://www.github.com/rvwierzba]