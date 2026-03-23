# 🎭 Playwright Web Testing Suite

[![Tests](https://img.shields.io/badge/tests-passing-brightgreen?style=for-the-badge)](https://github.com)
[![Playwright](https://img.shields.io/badge/Playwright-v1.58.0-orange?style=for-the-badge&logo=playwright)](https://playwright.dev)
[![Node.js](https://img.shields.io/badge/Node.js-LTS-green?style=for-the-badge&logo=node.js)](https://nodejs.org)
[![GitHub Actions](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-blue?style=for-the-badge&logo=github-actions)](https://github.com/features/actions)

---

## 📋 Sobre o Projeto

Suite completa de **testes automatizados** desenvolvida com **Playwright** para validação segura e inteligente de aplicações web. O projeto foi estruturado para execução contínua em **pipelines CI/CD** através do **GitHub Actions**, garantindo qualidade em cada commit.

Todos os testes geram **relatórios detalhados em HTML** com vídeos e traces de execução, facilitando análise e debugging de falhas.

---

## ✨ Recursos Principais

- ✅ **Testes Multiplataforma** - Execução em Chromium, Firefox e WebKit
- 🚀 **Execução Paralela** - Testes rodando simultaneamente para ganho de performance
- 📊 **Relatórios HTML Interativos** - Visualização completa dos resultados
- 🎬 **Vídeos de Execução** - Gravação automática dos testes
- 🔍 **Traces Detalhados** - Debug profundo com registro de eventos
- 🔄 **Retry Automático** - Retentativas inteligentes em CI/CD
- ⚡ **GitHub Actions Integrado** - Pipeline CI/CD automático

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Propósito |
|-----------|--------|----------|
| **Playwright** | ^1.58.0 | Framework de automação e testes |
| **Node.js** | LTS | Runtime JavaScript |
| **GitHub Actions** | Latest | Automação CI/CD |

---

## 📦 Pré-requisitos

Antes de iniciar, certifique-se de ter instalado:

- **Node.js** (versão LTS ou superior) - [Download](https://nodejs.org)
- **npm** (gerenciador de pacotes Node) - Instalado junto com Node.js
- **Git** - Para versionamento - [Download](https://git-scm.com)

---

## 🚀 Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/mc6-playwrite-web.git
cd mc6-playwrite-web
```

### 2. Instale as dependências

```bash
npm ci
```

### 3. Instale os navegadores do Playwright

```bash
npx playwright install --with-deps
```

---

## ▶️ Executando os Testes

### Executar todos os testes

```bash
npx playwright test
```

### Executar com modo UI interativo

```bash
npx playwright test --ui
```

### Executar arquivo específico

```bash
npx playwright test tests/login2/test-login2.spec.js
```

### Executar testes em modo debug

```bash
npx playwright test --debug
```

### Executar em navegador específico

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

---

## 📊 Visualizar Relatórios

Após a execução dos testes, visualize o relatório interativo:

```bash
npx playwright show-report
```

Este comando abre um servidor local com:
- 📈 Resumo de execução
- 🎬 Vídeos da execução
- 🔍 Traces detalhados
- ⏱️ Tempo de execução por teste
- 📍 Screenshots e prints de erro

---

## 🔄 GitHub Actions - CI/CD Automático

O projeto possui workflow automático configurado para:

- ✅ Executar testes em **cada push** (branches `main` e `master`)
- ✅ Validar pull requests automaticamente
- ✅ Retentativas automáticas (2x em caso de falha)
- ✅ Execução sequencial para estabilidade
- ✅ Upload automático de relatórios

### Workflow

```
┌─────────────────────────────────────────────────┐
│  GitHub Actions Trigger (push ou pull request)   │
└──────────────────┬────────────────────────────┘
                   │
         ┌─────────▼──────────┐
         │ Checkout código    │
         └─────────┬──────────┘
                   │
         ┌─────────▼──────────────────────┐
         │ Setup Node.js (LTS)            │
         └─────────┬──────────────────────┘
                   │
         ┌─────────▼───────────────────┐
         │ Install dependencies (npm ci)│
         └─────────┬───────────────────┘
                   │
         ┌─────────▼──────────────────────┐
         │ Install Playwright Browsers    │
         └─────────┬──────────────────────┘
                   │
         ┌─────────▼──────────────┐
         │ Run Playwright tests   │
         └─────────┬──────────────┘
                   │
         ┌─────────▼──────────────────────┐
         │ Upload relatório HTML          │
         │ (Retenção: 30 dias)            │
         └──────────────────────────────┘
```

### Arquivos da Configuração CI/CD

- `.github/workflows/playwright.yml` - Pipeline de execução
- Relatórios salvos como artifacts por 30 dias

---

## 📂 Estrutura do Projeto

```
mc6-playwrite-web/
│
├── 📄 README.md                          # Este arquivo
├── 📄 package.json                       # Dependências do projeto
├── ⚙️  playwright.config.js              # Configuração Playwright
│
├── 📁 .github/
│   └── 📁 workflows/
│       └── 📄 playwright.yml             # Workflow CI/CD
│
├── 📁 tests/
│   ├── 📄 example.spec.js                # Exemplo de teste
│   └── 📁 login2/                        # Testes de login
│       ├── 📄 page-login2.js             # Page Object do login
│       └── 📄 test-login2.spec.js        # Specs de teste do login
│
├── 📁 playwright-report/                 # Relatórios gerados
│   └── 📄 index.html                     # Relatório HTML interativo
│
└── 📁 test-results/                      # Resultados brutos dos testes
```

---

## 🎯 Padrões e Melhores Práticas

Este projeto segue as melhores práticas de teste web:

### Page Object Model (POM)
- Separação entre lógica de teste e elementos de página
- Reutilização de código e manutenção simplificada
- Exemplo: `login2/page-login2.js`

### Especificações de Teste
- Um arquivo spec por caso de teste
- Descrições claras e objetivas
- Exemplo: `login2/test-login2.spec.js`

### Relatórios Automáticos
- Geração automática de HTML reports
- Vídeos e traces para debugging
- Configuração em `playwright.config.js`

---

## 📈 Configurações Importantes

### playwright.config.js - Highlights

```javascript
// Base URL dos testes
baseURL: 'https://automationpratice.com.br'

// Relatório em HTML
reporter: 'html'

// Vídeos de todas as execuções
video: 'on'

// Traces em falhas
trace: 'on-first-retry'

// Suporte multiplataforma
projects: ['chromium', 'firefox', 'webkit']
```

---

## 🤝 Contribuindo

Para contribuir com este projeto:

1. Faça um fork do repositório
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

---

## 📞 Suporte e Contato

Desenvolvido por **[Alexsandro Amâncio](https://www.linkedin.com/in/alexsandroamancio1985/)**

### Links Úteis

- 🔗 [LinkedIn do Desenvolvedor](https://www.linkedin.com/in/alexsandroamancio1985/)
- 📚 [Documentação Playwright](https://playwright.dev)
- 🐙 [GitHub Actions Docs](https://docs.github.com/en/actions)
- 🌐 [Automation Practice](https://automationpratice.com.br)

---

## 📄 Licença

Este projeto está licenciado sob a Licença ISC.

---

<div align="center">

### ⭐ Se este projeto foi útil, considere dar uma estrela! ⭐

**Desenvolvido com ❤️ usando Playwright**

![Playwright](https://img.shields.io/badge/Made%20with-Playwright-orange?style=for-the-badge)
![GitHub](https://img.shields.io/badge/GitHub-Profile-black?style=for-the-badge&logo=github)

</div>
