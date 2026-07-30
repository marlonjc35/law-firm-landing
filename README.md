# Silva & Associados – Advocacia Especializada
CLIQUE NO LINK E TENHA ACESSO A DEMONSTRAÇÃO DO PROJETO (DE MODO OPERACIONAL) NA HORA SEM TER QUE INSTALAR NADA >> 
💻 **Demonstração:** [https://law-firm-landing-nu.vercel.app](https://law-firm-landing-nu.vercel.app)
📂 **Código-fonte:** [https://github.com/marlonjc35/landing-page-advocacia](https://github.com/marlonjc35/landing-page-advocacia)

Landing page profissional (one-page) para escritório de advocacia, construída com Next.js 15, Tailwind CSS e TypeScript. Design moderno e minimalista, totalmente responsiva, com SEO otimizado e formulário de contato integrado.

<p align="center">
  <img src="public/preview.png" alt="Silva & Associados – Preview" width="100%" />
</p>

<p align="center">
  <img src="public/demo.gif" alt="Silva & Associados – Demonstração" width="100%" />
</p>



## ✨ Funcionalidades

- **One-page** com navegação por smooth scroll
- **Seções**: Hero, Sobre, Serviços, Equipe, Depoimentos, Contato e Rodapé
- **Design responsivo** (desktop, tablet, mobile)
- **Formulário de contato** com validação client-side e server-side
- **API Route** com Nodemailer para envio de e-mails via SMTP
- **Google Maps** integrado (embed via iframe, sem API key)
- **SEO otimizado**: Meta tags, Open Graph, Twitter Cards, JSON-LD (`LegalService`), sitemap.xml e robots.txt
- **Acessibilidade**: Aria-labels, contraste adequado, navegação por teclado
- **Performance**: Fontes otimizadas com `next/font`, static generation

## 🛠️ Stack Tecnológica

| Tecnologia | Função |
|---|---|
| [Next.js 15](https://nextjs.org/) | Framework React (App Router) |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática |
| [Tailwind CSS v4](https://tailwindcss.com/) | Estilização utility-first |
| [Nodemailer](https://nodemailer.com/) | Envio de e-mails via SMTP |
| [lucide-react](https://lucide.dev/) | Ícones |
| [Vercel](https://vercel.com/) | Deploy e hospedagem |

## 🎨 Design

- **Paleta de cores**: Azul marinho (`#0a2540`), cinza ardósia, branco, dourado (`#c5a572`)
- **Tipografia**: Playfair Display (títulos) + Inter (corpo de texto)
- **Layout**: Minimalista com whitespace generoso e sombras subtis

## 📁 Estrutura do Projeto

```
law-firm-landing/
├── app/
│   ├── layout.tsx              # Layout root + SEO metadata + JSON-LD
│   ├── page.tsx                # Página única (compõe todas as seções)
│   ├── globals.css             # Tailwind + tema customizado (cores, fonts)
│   ├── sitemap.ts              # Sitemap dinâmico
│   ├── robots.ts               # Robots.txt
│   └── api/
│       └── contact/
│           └── route.ts        # POST handler do formulário de contato
├── components/
│   ├── Navbar.tsx              # Navegação fixa com menu mobile
│   ├── Hero.tsx                # Apresentação principal + CTAs
│   ├── About.tsx               # Sobre o escritório + estatísticas
│   ├── Services.tsx            # Grid de áreas de atuação
│   ├── Team.tsx                # Cards da equipe
│   ├── Testimonials.tsx        # Depoimentos de clientes
│   ├── Contact.tsx             # Formulário + Google Maps
│   ├── Footer.tsx              # Rodapé com contatos e redes sociais
│   └── SocialIcons.tsx         # Ícones SVG (LinkedIn, Instagram, Facebook)
├── lib/
│   └── mailer.ts               # Configuração Nodemailer (SMTP)
├── public/                     # Assets estáticos
├── .env.local.example          # Template de variáveis de ambiente
├── next.config.ts
├── package.json
├── tsconfig.json
└── postcss.config.mjs
```

## 🚀 Como Executar Localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18+ (recomendado 20+)
- npm ou yarn

### Passo a passo

1. **Clone o repositório**

```bash
git clone https://github.com/seu-usuario/law-firm-landing.git
cd law-firm-landing
```

2. **Instale as dependências**

```bash
npm install
```

3. **Configure as variáveis de ambiente** (opcional para desenvolvimento)

```bash
cp .env.local.example .env.local
```

Edite `.env.local` com suas credenciais SMTP. Sem configuração SMTP, o formulário loga as mensagens no console.

4. **Execute o servidor de desenvolvimento**

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## 📧 Configuração do E-mail (SMTP)

O formulário de contato envia e-mails via Nodemailer. Configure as variáveis no arquivo `.env.local`:

| Variável | Descrição |
|---|---|
| `SMTP_HOST` | Servidor SMTP (ex: `smtp.gmail.com`) |
| `SMTP_PORT` | Porta SMTP (ex: `587` ou `465`) |
| `SMTP_USER` | Usuário/e-mail de envio |
| `SMTP_PASS` | Senha ou app password |
| `CONTACT_EMAIL` | E-mail que recebe as mensagens |

> **Nota**: Para Gmail, use uma [App Password](https://support.google.com/accounts/answer/185833), não a senha normal.

## 🌐 Deploy na Vercel

1. Faça push do código para o GitHub
2. Acesse [vercel.com](https://vercel.com) e conecte seu repositório
3. Configure as variáveis de ambiente em **Settings → Environment Variables**
4. Clique em **Deploy**

A Vercel detecta automaticamente o Next.js — nenhuma configuração extra é necessária.

## 📝 Scripts Disponíveis

| Script | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Servidor de produção |
| `npm run lint` | Verificação ESLint |

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

Desenvolvido como projeto de portfólio. O conteúdo (nomes, endereços, depoimentos) é fictício.
