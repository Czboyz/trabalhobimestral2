<h1 align="center">⚡ Pokédex Explorer</h1>

<p align="center">
  Um catálogo interativo de Pokémon desenvolvido com React Native e Expo.
</p>

<p align="center">
  <img alt="Expo SDK" src="https://img.shields.io/badge/Expo-SDK%2056-000020?style=for-the-badge&logo=expo&logoColor=white" />
  <img alt="React Native" src="https://img.shields.io/badge/React%20Native-0.85-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img alt="License" src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" />
</p>

---

## 📋 Sobre o Projeto

O **Pokédex Explorer** foi desenvolvido como projeto prático da disciplina de Desenvolvimento Mobile com o objetivo de consolidar conceitos fundamentais de arquitetura mobile utilizando React Native e Expo. O aplicativo permite explorar Pokémon, visualizar detalhes individuais e gerenciar uma lista de favoritos utilizando gerenciamento de estado local e global.

**Participante:** César Silva

---

## ✨ Funcionalidades

| Funcionalidade              | Descrição                                                                |
| --------------------------- | ------------------------------------------------------------------------ |
| 📜 **Listagem de Pokémon**  | Exibe uma lista de Pokémon obtidos através da PokeAPI.                   |
| 🔍 **Busca Dinâmica**       | Permite pesquisar Pokémon por nome em tempo real.                        |
| 🧬 **Tela de Detalhes**     | Exibe informações detalhadas como imagem, altura e peso.                 |
| ⭐ **Sistema de Favoritos** | Adiciona e remove Pokémon favoritos utilizando Context API e useReducer. |
| ⏳ **Feedback Visual**      | Exibe indicadores de carregamento durante as requisições da API.         |

---

## 🛠️ Tecnologias

- Expo ~56.0
- React Native 0.85
- React 19
- TypeScript 6.0
- React Navigation (Native Stack)
- Context API
- useReducer
- PokeAPI

---

## 🏗️ Arquitetura

```text
src/
├── contexts/
│   └── FavoritesContext.tsx
├── routes/
│   └── index.tsx
├── screens/
│   ├── Home/
│   │   └── index.tsx
│   └── Details/
│       └── index.tsx
├── services/
│   └── api.ts
└── App.tsx
```

### Decisões de Design

- Context API + useReducer para gerenciamento global de favoritos.
- useState para estados locais da interface.
- useEffect para carregamento dos dados da API.
- React Navigation para navegação entre telas.
- Consumo de API REST pública utilizando Fetch API.

---

## 🚀 Como Executar

### Pré-requisitos

- Node.js (versão LTS recomendada)
- Expo Go instalado no celular ou emulador Android/iOS

### Passo a Passo

```bash
# Clone o repositório
git clone https://github.com/SEU-USUARIO/pokedex-explorer.git

# Entre na pasta
cd pokedex-explorer

# Instale as dependências
npm install

# Execute o projeto
npx expo start
```

Com o servidor iniciado:

| Comando | Ação               |
| ------- | ------------------ |
| a       | Abrir no Android   |
| i       | Abrir no iOS       |
| w       | Abrir no navegador |
| QR Code | Abrir pelo Expo Go |

---

## 🌐 API

Este projeto consome a PokeAPI, uma API pública e gratuita com informações sobre Pokémon.

### Endpoints Utilizados

```http
GET /pokemon?limit=50
```

```http
GET /pokemon/{name}
```

### Documentação

https://pokeapi.co/docs/v2/

---

## 📚 Conceitos Aplicados

- Consumo de API Externa
- Navegação entre Telas
- Passagem de Parâmetros
- useState
- useEffect
- useReducer
- Context API
- Tratamento de Loading
- Estruturação de Projeto React Native

---

## 📄 Licença

Projeto desenvolvido para fins acadêmicos na FATEC como atividade prática da disciplina de Desenvolvimento Mobile.
