# 🎬 Catálogo de Filmes e Séries

Projeto desenvolvido como parte do **Trabalho 3** da disciplina, com foco em consumo de API, manipulação de dados no front-end e experiência de usuário.

O sistema permite buscar filmes e séries, visualizar detalhes completos, favoritar conteúdos e filtrar resultados de forma dinâmica.

---

## 🚀 Demonstração

O projeto funciona totalmente no navegador, consumindo dados da API **OMDb** e utilizando armazenamento local (LocalStorage) para salvar favoritos.

---

## 🎯 Objetivo do Projeto

Desenvolver uma aplicação front-end utilizando JavaScript puro, integrando uma API pública para consumo de dados e aplicando boas práticas de:

- Manipulação do DOM
- Requisições assíncronas (fetch/async-await)
- Armazenamento local (LocalStorage)
- Componentização simples em JS
- Interface responsiva

---

## 🧩 Funcionalidades

### 🔎 Busca de Filmes/Séries
- Pesquisa de filmes e séries via API OMDb
- Atualização dinâmica dos resultados

### 🎞️ Exibição em Grid Responsivo
- Layout adaptável para diferentes tamanhos de tela
- Cards com poster, título, ano e tipo

### 📖 Modal de Detalhes
- Exibição de informações completas:
  - Poster
  - Sinopse
  - Nota IMDb
  - Gênero
  - Diretor
  - Elenco
  - Duração

### ❤️ Sistema de Favoritos
- Adição de filmes aos favoritos
- Persistência via LocalStorage
- Página separada para visualização dos favoritos

### 🎭 Filtro por Gênero
- Extração dinâmica dos gêneros
- Filtragem em tempo real dos resultados

### 📄 Paginação
- Navegação entre páginas de resultados
- Controle de limite de páginas da API
- Botões anterior/próximo com validação de estado

### ⏳ Loading State
- Indicador de carregamento durante requisições à API

---

## 🛠️ Tecnologias Utilizadas

- HTML5
- CSS3 (TailwindCSS)
- JavaScript (ES6+)
- OMDb API
- LocalStorage

---

## 📁 Estrutura do Projeto


trabalho3/
├── index.html
├── styles/
│ └── style.css
├── js/
│ ├── main.js # Lógica principal da aplicação
│ ├── api.js # Funções de requisição à API OMDb
│ ├── storage.js # Gerenciamento de LocalStorage (favoritos)
│ ├── config.js # Gerenciamento de links e chave api
│ ├── config.js # Gerenciamento de questões dos favoritos
└── README.md


---

## ⚙️ Como Executar o Projeto

1. Clone este repositório:
```bash
git clone https://github.com/DAJINHOO/trabalho_3.git
Abra o projeto no VS Code
Utilize a extensão Live Server para rodar o index.html
Ou abra diretamente no navegador
🔑 API Utilizada

Este projeto utiliza a API pública da OMDb:

https://www.omdbapi.com/

É necessário uma chave de API gratuita para funcionamento.

📌 Aprendizados

Durante o desenvolvimento deste projeto foram aplicados conceitos como:

Consumo de APIs REST
Manipulação de DOM com JavaScript puro
Async/Await e Promises
Persistência de dados no navegador
Componentização básica com funções JS
UX com modais, loading e paginação
🧠 Melhorias Futuras
🔍 Busca com debounce (evitar múltiplas requisições)
🎨 Skeleton loading nos cards
❤️ Animações no sistema de favoritos
📱 Melhorias de responsividade mobile
⚡ Otimização de chamadas à API
🎬 Integração com trailers (YouTube API)
👨‍💻 Autor

Desenvolvido como atividade acadêmica.