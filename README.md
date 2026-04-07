# 🍔 Food Page

Uma página web moderna e responsiva para um restaurante/serviço de delivery de comida, desenvolvida com HTML, CSS e JavaScript puro.

## ✨ Características

- ✅ **Design Responsivo** - Funciona perfeitamente em desktop, tablet e mobile
- ✅ **Menu de Navegação** - Menu dinâmico com botão hamburger para mobile
- ✅ **Navbar com Efeito de Sombra** - Shadow aparece ao rolar a página
- ✅ **Cardápio Interativo** - Exibição dos pratos com avaliações e preços
- ✅ **Depoimentos** - Seção de avaliações de clientes
- ✅ **Integração com WhatsApp** - Botão de contato via WhatsApp
- ✅ **Redes Sociais** - Links para Instagram, Facebook e X (Twitter)
- ✅ **FontAwesome Icons** - Ícones modernos e profissionais

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização e responsividade
- **JavaScript (Vanilla)** - Interatividade
- **FontAwesome 7.0** - Sistema de ícones
- **Google Fonts (Poppins)** - Tipografia

## 📁 Estrutura do Projeto

```
food-page/
├── index.html              # Página principal
├── README.md              # Este arquivo
├── assets/
│   ├── css/
│   │   └── style.css      # Estilos da página
│   ├── images/            # Imagens do projeto
│   └── js/
│       └── script.js      # Scripts e interatividade
```

## 🚀 Funcionalidades JavaScript

### 1. Menu Mobile (Hamburger)

Abre e fecha o menu em dispositivos móveis com animação suave.

### 2. Navbar com Shadow

Adiciona sombra na header quando o usuário rola a página:

```javascript
const shadowHeader = () => {
  const header = document.querySelector("header")
  if (header) {
    window.scrollY >= 50
      ? header.classList.add("shadow_header")
      : header.classList.remove("shadow_header")
  }
}
```

## 🎨 Paleta de Cores

| Cor     | Valor   | Uso                    |
| ------- | ------- | ---------------------- |
| Branco  | #fff    | Fundo, textos claros   |
| Preto   | #1d1d1d | Textos principais      |
| Cinza   | #434343 | Textos secundários     |
| Bege    | #fff9ea | Fundo principal        |
| Amarelo | #ffe100 | Acentos e destaques    |
| Dourado | #e9a209 | Botões e ícones ativos |

## 📱 Responsividade

- **Desktop** - Layout completo com sidebar de imagens
- **Tablet** (até 1024px) - Ajustes no menu e grid de pratos
- **Mobile** (até 426px) - Menu hamburger e layout single-column
- **Pequeno** (até 376px) - Otimizações adicionais

## 🔧 Como Usar

1. Clone ou baixe o projeto
2. Abra o arquivo `index.html` no navegador
3. Customize as informações conforme necessário:
   - Altere nome, descrição e preços em `index.html`
   - Adapte cores em `assets/css/style.css` (variáveis CSS no `:root`)
   - Adicione suas imagens na pasta `assets/images/`
   - Atualize links de contato (WhatsApp, redes sociais)

## 📞 Contato

- **WhatsApp**: (11) 91234-5678
- **Instagram**: @seu_usuario
- **Facebook**: seu_pagina
- **X (Twitter)**: @seu_usuario

## 👤 Autor

Desenvolvido por **Diego Francisco da Silva** ❤️

## 📄 Licença

Este projeto é de código aberto e pode ser utilizado livremente para fins educacionais e comerciais.

---

**Última atualização**: Abril de 2026
