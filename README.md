# Felipe Moura Franzo · Portfólio

Site pessoal: **https://felipemourafranzo.github.io/**

Estagiário de desenvolvimento Java na Trix Tecnologia Inteligente e estudante de Ciência da Computação no CEUB, em Brasília.

## Seções

- **Início**: nome, foto e um painel de azulejos que gira com o scroll
- **Sobre mim**: quem sou, trabalho, estudo e idiomas
- **O que eu uso**: Java, JSF 2, Struts, Hibernate, PostgreSQL, Oracle, SQL e procedures, Wildfly, Git e GitLab, Linux, HTML, CSS, JavaScript e Python
- **Projetos**: X Martelinho e Guia Leonida
- **Contato**: e-mail, LinkedIn e GitHub

## Visual

Inspirado nos azulejos azul e branco de Brasília. Os quatro desenhos de azulejo são SVGs feitos para este site e se encaixam em qualquer rotação.

## Tecnologias do site

- HTML, CSS e JavaScript puro, sem etapa de build
- [GSAP](https://gsap.com/) 3.12 + ScrollTrigger para as animações e [Lenis](https://lenis.darkroom.engineering/) para o scroll suave
- Fonte Archivo (Google Fonts) e ícones do [Devicon](https://devicon.dev/) (MIT)

Com "reduzir movimento" ligado no sistema, ou se o JavaScript não carregar, a página aparece completa e sem animações.

## Estrutura

```
├── index.html          ← página e os desenhos dos azulejos
├── css/style.css
├── js/main.js
└── assets/
    ├── foto.webp
    ├── og.jpg          ← prévia do link no WhatsApp/LinkedIn
    ├── favicon.svg
    ├── icons/          ← ícones das ferramentas
    └── projetos/       ← prints dos projetos
```

## Rodar localmente

```powershell
python -m http.server 5173
```

Depois abra http://localhost:5173.
