# Supremo - Soluções em Negócios Imobiliários

Site institucional de uma imobiliária fictícia focada em imóveis na Praia Brava e Fazenda em Itajaí/SC.

> ⚠️ **Nota**: Este projeto é apenas um teste aplicado para uma vaga de front-end.

## 📋 Sobre o Projeto

Landing page responsiva para a imobiliária Supremo, apresentando:

- **Hero Section** com sistema de busca de imóveis
- **Catálogo de Cidades** (Itajaí, Praia Brava, Balneário Camboriú)
- **Seção de Destaques** com imóveis em destaque
- **Seção de Exclusivos** com imóveis exclusivos
- **Sobre Nós** com informações da empresa
- **CTAs** para anunciar imóveis e conhecer a equipe
- **Footer** completo com navegação e informações de contato

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização customizada
- **JavaScript** (Vanilla) - Interatividade
- **Bootstrap 5.3.2** - Framework CSS
- **Font Awesome 6.5.1** - Ícones
- **Google Fonts** (Poppins) - Tipografia

## 📁 Estrutura do Projeto

```
supremo/
├── index.html              # Página principal
├── README.md               # Documentação
├── css/
│   ├── style.css           # Importa todos os estilos
│   ├── base.css            # Estilos base e variáveis
│   ├── components.css      # Componentes reutilizáveis
│   ├── layout.css          # Layout das seções
│   └── responsive.css      # Media queries
├── js/
│   ├── render-properties.js # Renderização dinâmica dos imóveis
│   └── search.js            # Funcionalidade de busca
└── img/                     # Imagens do projeto
```

## 🚀 Como Executar

1. Clone o repositório:

   ```bash
   git clone https://github.com/gustavo-sotero/supremo.git
   ```

2. Navegue até a pasta do projeto:

   ```bash
   cd supremo
   ```

3. Abra o arquivo `index.html` no navegador ou utilize um servidor local:

   ```bash
   # Com Python
   python -m http.server 8080

   # Com Node.js (npx)
   npx serve
   ```

4. Acesse `http://localhost:8080` no navegador.

## ✨ Funcionalidades

- ✅ Design responsivo (mobile-first)
- ✅ Navegação suave entre seções
- ✅ Formulário de busca de imóveis com filtros
- ✅ Cards de imóveis renderizados dinamicamente via JavaScript
- ✅ Badges dinâmicos (Exclusivo, Mobiliado, Na Planta)
- ✅ Otimização de performance (lazy loading de imagens)
- ✅ Acessibilidade (ARIA labels, semântica HTML)
- ✅ Content Security Policy (CSP) configurado

## 📱 Responsividade

O site é totalmente responsivo e adaptado para:

- 📱 Dispositivos móveis
- 📱 Tablets
- 💻 Desktops
- 🖥️ Telas grandes

## 👤 Autor

**Gustavo Sotero**

- GitHub: [@gustavo-sotero](https://github.com/gustavo-sotero)
