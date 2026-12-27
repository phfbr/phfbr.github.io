# Portfólio · Pedro Henrique Barbosa

Portfólio pessoal de Análise de Dados e BI, em português, inglês e espanhol, com modo claro e escuro.

Site estático (HTML, CSS e JavaScript), sem build e sem dependências para instalar.

## Estrutura

| Arquivo | O que é |
|---|---|
| `index.html` | Estrutura da página |
| `style.css` | Visual: cores, layout e telas menores |
| `app.js` | Monta a página e cuida das interações |
| `icons.js` | Ícones (Lucide) |
| `fonts/` | Fontes Sora e Manrope |
| `data.js` | **Todos os textos** do site nos 3 idiomas: experiências, projetos e competências |
| `img/` | Foto, miniaturas dos projetos e imagem de prévia para links (`og.jpg`) |
| `img/g/` | Telas de cada dashboard, mostradas na janela de detalhes |
| `*.pdf` | Currículos em PT, EN e ES (o botão "Baixar currículo" usa o do idioma escolhido) |
| `favicon.svg` | Ícone da aba do navegador |

## Como editar

- **Mudar um texto:** edite `data.js`. Cada texto tem as versões `pt`, `en` e `es`.
- **Adicionar um projeto:** copie um bloco dentro de `window.PROJ` em `data.js`, ponha as imagens em `img/` (miniatura com o mesmo `id`) e em `img/g/` (telas), e ajuste o número de projetos em `st.3b`.
- **Trocar a cor de destaque:** altere `--ac` e `--ac2` no início do `style.css`.
- **Escolher os destaques:** ajuste `FEATURED` (vitrine) e `MOSAIC` (telas do topo) no início do `app.js`.

## Link direto para um projeto

Adicione `#p-` e o id do projeto ao endereço, por exemplo `.../#p-olist`, `#p-rh`, `#p-cyber`, `#p-neuro`, `#p-crm`, `#p-clima`, `#p-goias`, `#p-vila`, `#p-fin`.

## Endereços antigos

A pasta `projetos/` guarda as páginas do site anterior (`/projetos/inteligencia-receita.html` etc.). Cada uma redireciona para o projeto correspondente no site novo, para que links antigos (currículo, LinkedIn) continuem funcionando.

## Publicação

O site fica no repositório `phfbr.github.io`, publicado em `https://phfbr.github.io/`.
A versão anterior do site está guardada na branch `site-antigo`.
