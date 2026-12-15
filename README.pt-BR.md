# `heimdall-agent` — Sentinela de Engenharia Multiagente e Bootstrap de Ambiente

<p align="left">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square" alt="Licença: MIT" /></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%3E%3D18.0.0-339933.svg?style=flat-square&logo=node.js&logoColor=white" alt="Node >= 18" /></a>
  <a href="#10-personas-de-agentes-predefinidas"><img src="https://img.shields.io/badge/agents-10%20predefinidos-orange.svg?style=flat-square" alt="Agentes: 10 Predefinidos" /></a>
  <a href="#inventario-de-skills-80-modulos-em-35-toolkits"><img src="https://img.shields.io/badge/skills-35%20toolkits%20%2880%20m%C3%B3dulos%29-blueviolet.svg?style=flat-square" alt="Skills: 35 Toolkits (80 Módulos)" /></a>
  <a href="#ferramentas-e-runtimes-suportados"><img src="https://img.shields.io/badge/runtimes-Antigravity%20%7C%20Claude%20%7C%20Codex%20%7C%20Hermes%20%7C%20OpenClaw-black.svg?style=flat-square" alt="Runtimes" /></a>
</p>

🌐 **Idioma / Language:** [English](README.md) | **Português (Brasil)**

O **Heimdall** é um toolkit portátil de bootstrap e sentinela de qualidade para engenharia de software multiagente. Ele impõe portões de planejamento antes de gerar código, corta código inchado gerado por IA (*AI slop*), isola limites de módulos e sincroniza **10 personas de agentes especializados** e **80 skills modulares** no **Google Antigravity**, **Claude Code**, **OpenAI Codex CLI**, **Hermes Agent**, **OpenClaw**, **OpenDesign** e **Claude Desktop**.

---

<a id="indice"></a>
## Índice

- [1. O que é o Heimdall?](#1-o-que-e-o-heimdall)
- [2. O que ele faz](#2-o-que-ele-faz)
- [3. Como funciona (Arquitetura, Arquivos e Hooks)](#3-como-funciona)
- [4. Como instalar](#4-como-instalar)
- [5. Como usar (CLI e Comandos Slash)](#5-como-usar)
- [6. Lista completa de Skills e Agentes](#6-lista-completa-de-skills-e-agentes)
- [7. Ferramentas complementares](#7-ferramentas-complementares)
- [Licença](#licenca)

---

<a id="1-o-que-e-o-heimdall"></a>
## 1. O que é o Heimdall?

O **Heimdall** é uma camada de bootstrap e coordenação multiagente para ferramentas de programação com IA. Mais do que um simples pacote de skills, ele instala uma **forma disciplinada de planejar, codar e revisar** — combinando comunicação direta, verificação empírica, edições cirúrgicas e hooks de segurança em tempo de execução.

Em vez de manter instruções espalhadas, prompts duplicados e configurações dessincronizadas entre cada cliente de IA, o Heimdall oferece uma única fonte de verdade:

* **Skills Modulares**: 80 capacidades ativadas sob demanda (banco de dados, auditoria de segurança, design system, progressive disclosure, debugging, PRs, triagem) que carregam apenas quando necessárias, economizando tokens de contexto.
* **Personas de Agentes Especializados**: 10 papéis predefinidos com janelas de contexto isoladas (`orchestrator`, `tester`, `frontend-designer`, `mobile-designer`, `reviewer`, `security-auditor`, `database-architect`, `code-sentinel`, `modernizer`, `cloud-engineer`).
* **Doutrina Universal**: Regras centrais (`AGENTS.md`) sincronizadas em todos os harnesses, garantindo portões de planejamento, TDD e alterações mínimas no código.

O Heimdall roda em **Windows, macOS e Linux**, usando *junctions* nativas (Windows) e *symlinks* (POSIX) para manter todas as ferramentas sincronizadas sem duplicar arquivos.

[↑ Voltar ao topo](#indice)

---

<a id="2-o-que-ele-faz"></a>
## 2. O que ele faz

O Heimdall transforma assistentes de IA soltos em um time de engenharia disciplinado:

1. **Portão de Planejamento Interativo (`/grill-me`)**: Segura a geração impulsiva de código em tarefas complexas. Faz perguntas objetivas sobre casos de borda e apresenta duas opções de arquitetura antes de fechar o plano.
2. **Combate ao AI Slop e Contenção de Código**: Aplica as diretrizes de simplicidade do Karpathy (prefira 50 linhas diretas a 200 abstratas, edições cirúrgicas) e remove comentários óbvios, wrappers desnecessários e visuais genéricos de IA.
3. **TDD de Verdade**: Exige teste automatizado falhando antes de escrever a implementação. Bloqueia falsas verificações (`curl 200`, `grep`, checagem superficial de container).
4. **Testes E2E com Playwright**: Exige validação real no navegador via Playwright para qualquer mudança visual ou interativa.
5. **Revisão Adversarial Sem Viés**: Dispara revisores sem acesso ao histórico da conversa (*Goldfish*) para auditar diffs brutos em busca de regressões silenciosas, falhas de borda e desvio da especificação.
6. **Bloqueio de Comandos Perigosos em Tempo Real**: Hooks de ciclo de vida interceptam comandos destrutivos (`rm -rf /`), `curl | sh`, `git --no-verify`, dev servers travados, segredos no `git add` e `force push` em branches protegidas.

### Metodologia Central e Suíte Nativa

- **BLUF e ASD-STE100 (`communication-doctrine`):** Veredito e impacto logo nas primeiras 1–2 frases; passos no imperativo, com no máximo 20 palavras e sem qualificadores vagos.
- **Engenharia de Alto Rigor (`pstack-discipline`, `karpathy-guidelines`, `thermo`, `ponytail`):** Prove que funciona, corrija a causa raiz, remova antes de adicionar e mantenha diffs enxutos.
- **Contexto Auto-Curável (`ruminate`, `handoff`, Context Sentinel):** Minera sessões antigas para extrair padrões por repositório e avisa antes de o contexto degradar (`hooks/heimdall-hook.cjs`).
- **Roteamento Dinâmico entre Famílias de Modelos (`heimdall sync-models`):** Distribui personas entre diferentes famílias (`claude`, `gemini`, `codex`, `glm`, `hunyuan`, `mimo`) sem *vendor lock-in*.
- **Suíte Nativa Herdr-App (`heimdall herdr`) e HUD de Terminal (`heimdall hud`):** Instala o layout `heimdall` no Herdr (temas claro/escuro Bifrost e Night-Blue, Sessions Cockpit + Auto-Resume, Skills Monitor & Library, árvore de arquivos `All | Changed` e correções de clipboard por SO), integração opcional com `MattJColes/herdr-web-browser` (painel lateral Chrome) e barra de status HUD de 2 linhas no terminal.

### Comparação: IA Padrão vs. Heimdall

| Área | IA Padrão (Sem Regras) | Com Heimdall |
| :--- | :--- | :--- |
| **Primeiro Prompt** | Gera 300 linhas de código sem validar nada. | **Portão Interativo**: pausa, investiga o código, tira dúvidas críticas e propõe 2 caminhos. |
| **Comunicação** | Textão genérico, conclusão escondida no final e passos vagos. | **BLUF + ASD-STE100**: conclusão nas linhas 1–2; passos diretos, objetivos e testáveis. |
| **Code Review** | A própria IA aprova o que escreveu com elogios vazios. | **Revisão Cega (Goldfish)**: revisor isolado avalia o diff puro sem viés da conversa. |
| **Tamanho do Código** | Wrappers redundantes, abstrações especulativas e boilerplate. | **Disciplina Karpathy & `pstack`**: subtrai antes de adicionar, foca na causa raiz e faz edits cirúrgicos. |
| **Verificação** | Diz "pronto!" sem rodar testes ou usa checagens rasas. | **TDD + Playwright**: teste falhando primeiro e prova empírica na suíte completa e no DOM. |
| **Segurança** | Pode subir dev server travado, rodar `rm -rf` ou dar `force push` na `main`. | **Hooks de Ciclo de Vida**: bloqueia dev servers, comandos destrutivos, segredos e `force push` no runtime e no Git. |
| **Configuração** | Prompts espalhados e desatualizados em cada ferramenta. | **Fonte Única de Verdade**: links nativos sincronizados em 1 segundo e auditoria via `stocktake` e `ruminate`. |

[↑ Voltar ao topo](#indice)

---

<a id="3-como-funciona"></a>
## 3. Como funciona (Arquitetura, Arquivos e Hooks)

O Heimdall fica entre seus clientes de IA e seus repositórios, distribuindo skills, personas, hooks e playbooks de forma padronizada.

### 1. Arquivos e Diretórios Sincronizados

Durante o bootstrap, o Heimdall cria *junctions* (Windows) ou *symlinks* (macOS/Linux) apontando deste repositório para as pastas de configuração de cada ferramenta:

| Origem no Heimdall | Destino Instalado | Finalidade |
| :--- | :--- | :--- |
| `skills/` | `~/.<ferramenta>/skills/` | 80 toolkits de domínio carregados sob demanda. |
| `agents/` | `~/.<ferramenta>/agents/` | 10 definições de personas de agentes especializados. |
| `hooks/` | `~/.claude/hooks/`<br>`~/.gemini/config/hooks.json`<br>`~/.codex/hooks.json` | Hooks de ciclo de vida orientados a eventos no Claude Code, Antigravity e Codex CLI. |
| `hooks/git/` | `.git/hooks/` (opcional) | Hook nativo `pre-push` do Git válido para qualquer ferramenta. |
| `doctrine/AGENTS.md` | `~/.claude/CLAUDE.md`<br>`~/.gemini/GEMINI.md`<br>`~/.codex/AGENTS.md`<br>`~/.hermes/AGENTS.md` | Doutrina universal e restrições operacionais compartilhadas. |
| `playbooks/` | `~/.<ferramenta>/playbooks/` | Playbooks operacionais (grilling, TDD, reviews, planos, backlog e CR). |
| `commands/` | `~/.claude/commands/` | Comandos slash (`/orchestrator`, `/orchestrate`, `/plan`, `/grill-me`, `/council`). |
| `tools/` | Diretório no `PATH` | Pontes cross-model (`claude-bridge`, `gemini-bridge`, `codex-bridge`) e CLI `heimdall`. |
| `docs/designs/` | Raiz do workspace | Planos canônicos (`YYYY-MM-DD <nome>.md`); planos concluídos vão para `old/`. |
| `docs/backlog.md` | Raiz do workspace | Backlog único do projeto e registro de Change Requests (CRs). |

### 2. O Modelo Elefante–Peixe Dourado (Google EGM)

O Heimdall adota a divisão de papéis do [`google/elephant-goldfish-model`](https://github.com/google/elephant-goldfish-model):

* **O Elefante (Coordenador)**: A sessão principal e a persona [`orchestrator`](#10-personas-de-agentes-predefinidas) guardam a memória longa, o histórico de decisões e o contexto completo do projeto.
* **O Peixe Dourado (Revisores e Testadores)**: Subagentes disparados para code review (`reviewer`) e diagnóstico de bugs (`tester`) operam intencionalmente sem acesso ao histórico da conversa. Eles avaliam apenas o diff bruto e os critérios de aceite, eliminando viés de confirmação.
* **Escada de 3 Níveis**:
  - **Nível 1 (Spike / Bugfix < 50 linhas)**: Zero cerimônia. Teste falhando primeiro e correção cirúrgica.
  - **Nível 2 (Feature Delimitada)**: Alinhamento rápido no chat com revisão crítica e de prontidão.
  - **Nível 3 (Arquitetural)**: Plano gravado em disco (`docs/designs/<feature>.md`), revisão em 4 etapas e controle de convergência em até 5 rodadas.
* **Execução Multi-Modelo Adaptativa**: Dentro do Herdr (`HERDR_ENV=1`), o Heimdall direciona revisões para outra família de modelo (ex.: Elefante Gemini validado por Claude ou Codex) em painéis laterais efêmeros (`herdr pane split` → `herdr agent prompt` → `herdr pane close`). Fora do Herdr, usa subagentes isolados nativos do harness atual.

### 3. Hooks de Ciclo de Vida Orientados a Eventos

O Heimdall inclui hooks sem dependências externas ([`hooks/heimdall-hook.cjs`](hooks/heimdall-hook.cjs)) registrados automaticamente no **Claude Code** (`~/.claude/settings.json`), **Google Antigravity** (`~/.gemini/config/hooks.json`) e **OpenAI Codex CLI** (`~/.codex/hooks.json`):

* **`UserPromptSubmit`**:
  - **Injeção de Doutrina de Comunicação**: Reforça BLUF e ASD-STE100 a cada prompt enviado.
* **`PreToolUse` (Bash/PowerShell)**:
  - **Bloqueio de Comandos Destrutivos**: Barra comandos como `rm -rf /` ou `rmdir /s /q C:\`.
  - **Bloqueio de Pipe-to-Shell e Bypass de Hooks**: Intercepta `curl | sh`, `wget | bash`, `git --no-verify` e `git commit -n` (com análise que respeita strings entre aspas).
  - **Política Zero Dev-Server**: Bloqueia servidores que ficam travados em segundo plano (`npm run dev`, `vite`, `next dev`, `uvicorn`, `python manage.py runserver`) e exige verificações que terminam sozinhas (testes, typecheck, lint, build).
  - **Proteção contra Force Push por Branch**: Bloqueia `git push --force` em `main`, `master`, `release` ou `production`. Em branches de feature (`feature/*`, `bugfix/*`), libera com aviso.
  - **Bloqueio de Segredos no Git**: Impede dar `git add` em arquivos `.env`, `id_rsa` ou `*.pem`.
  - **Context Sentinel**: Monitora turnos e consumo estimado de contexto do modelo ativo, alertando ao atingir 75% ou 40 turnos.
* **`PreToolUse` (Write/Edit e Read)**:
  - **Alerta de Contenção Karpathy**: Avisa quando a IA tenta gerar um único arquivo com mais de 800 linhas (exceto artefatos HTML/SVG/OpenDesign).
  - **GateGuard Opcional (`HEIMDALL_GATEGUARD=1`)**: Quando ativado, bloqueia a primeira edição em arquivos existentes que ainda não foram lidos na sessão atual.
* **`PreCompact`**:
  - **Reset e Lembrete Pré-Compactação**: Limpa o contador temporário da sessão e lembra o agente de salvar tarefas ativas e decisões em disco antes da compactação.
* **Hook Nativo `pre-push` do Git** ([`hooks/git/pre-push`](hooks/git/pre-push)):
  - Instalável em `.git/hooks/pre-push` de qualquer repositório para bloquear pushes não fast-forward em `main`/`master` em qualquer terminal ou harness.

*(Veja a [Seção 6: Lista completa de Skills e Agentes](#6-lista-completa-de-skills-e-agentes) para o inventário detalhado).*

[↑ Voltar ao topo](#indice)

---

<a id="4-como-instalar"></a>
## 4. Como instalar

### Opção 1: Instalação Assistida por IA (1 Prompt)

Cole este prompt em qualquer cliente de IA com acesso ao terminal local (Claude Code, Antigravity, Codex CLI, Cursor ou Hermes):

```text
Read https://raw.githubusercontent.com/bepaldes/heimdall-agent/main/INSTALL.md and install Heimdall for me.
```

A IA vai pedir confirmação, rodar `node setup.mjs --audit` para detectar seus harnesses instalados, deixar você escolher o perfil, executar o `setup.mjs` e validar tudo com `node setup.mjs doctor`.

### Opção 2: Instalação Rápida via CLI

Clone o repositório e rode o instalador com links vivos (*junctions/symlinks*):

```powershell
# 1. Clonar o repositório
git clone https://github.com/bepaldes/heimdall-agent.git
cd heimdall-agent

# 2. Instalar o ecossistema completo com links vivos
node setup.mjs --clean --link --yes
```

> **Assistente Interativo**: Rode `node setup.mjs` (ou `heimdall`) sem flags para abrir o menu interativo e escolher harnesses, perfis, HUD e manutenção.

### Perfis de Instalação

Escolha o perfil conforme a máquina e o tipo de projeto:

| Perfil | Skills | Agentes Predefinidos | Descrição | Ideal para |
| :--- | :---: | :---: | :--- | :--- |
| **`full`** *(Padrão)* | 80 | 10 | Suíte completa: planejamento, arquitetura, design, segurança, banco e higiene. | Uso diário em todas as ferramentas |
| **`minimal`** | 18 | 4 | Núcleo enxuto: `orchestrator`, `tester`, `code-sentinel`, `reviewer`. | Máquinas leves ou janelas de contexto menores |
| **`security`** | 13 | 4 | Suíte AppSec e segurança de agentes: `orchestrator`, `security-auditor`, `tester`, `reviewer`. | Pentests, auditorias e hardening pré-deploy |
| **`design`** | 13 | 4 | Frontend e mobile: `orchestrator`, `frontend-designer`, `mobile-designer`, `code-sentinel`. | Interfaces, design systems e UX |

Para instalar um perfil específico:
```powershell
node setup.mjs --profile minimal --link --clean --yes
```

<a id="ferramentas-e-runtimes-suportados"></a>
### Ferramentas e Runtimes Suportados

O Heimdall detecta e configura automaticamente as ferramentas instaladas:

| Ferramenta | Detecção | Integração |
| :--- | :--- | :--- |
| **Claude Code CLI** | `claude` no PATH | Links para `~/.claude/skills`, `agents`, `commands`, `hooks` + injeção no `settings.json` |
| **Google Antigravity** | `agy` no PATH | Links para `~/.gemini/skills`, `agents`, `.agents/` + hooks em `~/.gemini/config/hooks.json` |
| **OpenAI Codex CLI** | `codex` no PATH | Links para `~/.codex/skills`, `agents`, `AGENTS.md` + hooks em `~/.codex/hooks.json` |
| **Hermes Agent** | `hermes` no PATH / LocalAppData | Links para `%LOCALAPPDATA%\hermes\skills` + `external_dirs` no `config.yaml` |
| **OpenClaw** | `openclaw` no PATH | Links para `~/.openclaw/skills` + injeção em `AGENTS.md` / `SOUL.md` |
| **OpenDesign** | `open-design` no PATH / `.opendesign` | Modo canvas visual automático: pula o grilling do Turno 1, preserva `data-od-*` e aplica `taste-skill` + `antislop-ui` |
| **Claude Desktop** | `%APPDATA%\Claude` | Configura Context7 MCP e playbooks no `claude_desktop_config.json` |

### Arquitetura de Servidores MCP

O Heimdall gerencia servidores MCP (Model Context Protocol) com um **resolvedor baseado em template**, evitando a multiplicação de processos `npx` no Windows e mantendo a configuração consistente em todos os harnesses.

#### Como funciona

1. **Instalação Global**: No setup (`node setup.mjs`), o Heimdall instala os pacotes MCP globalmente via `npm install -g`:
   - `@upstash/context7-mcp` — consulta documentação atualizada de bibliotecas
   - `chrome-devtools-mcp` — automação de navegador e profiling de performance

2. **Resolução de Template**: O arquivo `config/mcp.template.json` define os servidores de forma portátil. O script `scripts/resolve-mcp.mjs` descobre os caminhos locais reais e gera `config/mcp.resolved.json` apontando direto para `node.exe`.

3. **Sincronização Não Destrutiva**: Atualiza cada harness instalado mesclando apenas os servidores gerenciados pelo Heimdall e preservando qualquer MCP manual que você já tenha (ex.: `skiff`):
   - Gemini → `~/.gemini/config/mcp_config.json`
   - Claude Code → `~/.claude/settings.json`
   - Codex CLI → `~/.codex/config.toml`
   - Hermes → `%LOCALAPPDATA%\hermes\config.yaml`

4. **Execução Direta via `node.exe`**: Sem `npx` e sem wrappers `cmd.exe`, gerando exatamente **1 processo por servidor por sessão** e zero processos órfãos ao fechar.

#### Comandos MCP do dia a dia

```powershell
# Re-resolver caminhos e sincronizar em todos os harnesses instalados
/mcp-sync

# Encerrar processos MCP órfãos deixados por sessões encerradas à força
/mcp-cleanup
```

#### Desativando servidores pesados

Edite `config/mcp.template.json`, marque `"disabled": true` no servidor desejado (ex.: `chrome-devtools`) e rode `/mcp-sync`.

[↑ Voltar ao topo](#indice)

---

<a id="5-como-usar"></a>
## 5. Como usar (CLI e Comandos Slash)

### 1. Comandos CLI do Dia a Dia (`heimdall` / `node setup.mjs`)

A instalação registra o comando global `heimdall` no seu `PATH` (equivalente a `node setup.mjs`):

```powershell
# Sincronização rápida em 1 segundo após instalar um novo harness
heimdall sync

# Auditar ferramentas instaladas, endpoints ativos e contagem de skills
heimdall audit

# Diagnóstico determinístico de links, entrypoints MCP, hooks e scan AgentShield opcional
heimdall doctor
heimdall doctor --security
heimdall doctor --json

# Auditar inventário de skills (frontmatter, duplicatas, drift de catálogo e colisão de gatilhos)
heimdall stocktake
heimdall stocktake --changed --json

# Gerar e abrir o console de diagnóstico em HTML estático (sem servidor)
heimdall dashboard
heimdall dashboard --no-open

# Configurar allowlists de execução autônoma por SO (safe-dev | full-autonomous | --reset)
heimdall permissions --preset safe-dev
heimdall permissions --preset full-autonomous
heimdall permissions --reset

# Criar o esqueleto de uma nova skill já sincronizada no catálogo e na documentação
heimdall create-skill minha-skill --category "Collaboration & Process" --profile minimal

# Atualizar catálogo dinâmico de modelos a partir do seu provedor/proxy ativo
heimdall sync-models

# Configurar Herdr-App (atalhos de clipboard, layout nativo Heimdall, temas, Cockpit e Skills)
heimdall herdr

# Ativar, desativar ou trocar o tema da statusline HUD de 2 linhas
heimdall hud
heimdall hud --on --theme night-blue
heimdall hud --off

# Listar o catálogo oficial de skills e repositórios upstream
heimdall skills

# Consultar atualizações upstream e protocolo de revisão limitada
heimdall update-skill ponytail
heimdall update-skill all

# Remover skills e personas do Heimdall com segurança em todos os harnesses
heimdall uninstall
```

#### Referência de Parâmetros da CLI

| Flag | Padrão | Descrição | Exemplo |
| :--- | :---: | :--- | :--- |
| `--profile <nome>` | `full` | Perfil de skills: `full`, `minimal`, `security` ou `design`. | `heimdall --profile minimal` |
| `--agents <alvos>` | `all` | Lista separada por vírgula: `claude`, `gemini`, `codex`, `hermes`, `openclaw`, `vscode`, `desktop`, `all`. | `heimdall --agents claude,vscode` |
| `herdr` / `--herdr` | `false` | Configura atalhos de clipboard no Herdr-App por SO, instala o layout nativo `heimdall` (temas Bifrost e Night-Blue, Cockpit + Auto-Resume, Skills Monitor e árvore de arquivos git-aware) e registra modelos no `+`. | `heimdall herdr` |
| `--theme <nome>` | `night-blue` | Tema de cores da HUD: `night-blue`, `heimdall`, `claude-warm` ou `titanium`. | `heimdall hud --theme claude-warm` |
| `--no-hud` | `false` | Pula a configuração da HUD durante o install ou sync. | `heimdall --no-hud` |
| `--link` | `true` (rec.) | Instala skills via *junctions* NTFS (Windows) ou *symlinks* POSIX (macOS/Linux). | `heimdall --link` |
| `--clean` | `false` | Remove skills antigas da pasta de destino antes de sincronizar. | `heimdall --clean` |
| `--dry-run` | `false` | Simula a execução mostrando o que seria feito sem alterar arquivos. | `heimdall --dry-run` |
| `-y`, `--yes` | `false` | Modo não interativo (pula prompts do assistente). | `heimdall --yes` |

---

### 2. Usando o Orchestrator e Comandos Slash

O **Orchestrator** coordena o ciclo de engenharia: valida requisitos, monta planos canônicos, delega subagentes especializados e cobra verificação antes de encerrar.

#### Como acionar
* **No Claude Code CLI**:
  - `/orchestrator <tarefa>` ou `/orchestrate <tarefa>`: inicia orquestração completa.
  - `/plan <feature>`: quebra a demanda em um plano canônico de 7 seções.
  - `/grill-me`: questiona premissas e trade-offs antes de travar a arquitetura.
  - `/council <proposta>`: dispara debate paralelo com 3 personas especializadas (roda automaticamente como Task 0 em planos EGM Nível 3).
* **No Google Antigravity**:
  - Mencione `@orchestrator` ou use `/plan` / `/grill-me`.
* **No OpenAI Codex CLI e Hermes**:
  - A doutrina em `AGENTS.md` ativa a disciplina do Orchestrator automaticamente em prompts de planejamento ou arquitetura.

#### Fluxo de Orquestração

```mermaid
flowchart TD
    A["Pedido do Usuário"] --> B["1. Portão de Grilling (/grill-me)"]
    B -->|Escopo e Perguntas Críticas| C["Alinhamento"]
    C --> D["2. Plano Canônico (/plan)"]
    D --> E["3. Despacho de Subagentes"]
    E --> F["tester (TDD: teste falhando primeiro)"]
    E --> G["designer (UI e limites de viewport)"]
    E --> H["code-sentinel (código mínimo e cirúrgico)"]
    F & G & H --> I["4. Verificação e Revisão"]
    I --> J["Testes E2E no Navegador (Playwright)"]
    I --> K["Code Review Adversarial (Goldfish)"]
    J & K --> L["Concluído"]
```

1. **Portão de Grilling (Turno 1)**: Classifica o escopo na escada de 3 níveis, checa o código existente para não reinventar a roda, faz 2–3 perguntas sobre falhas possíveis e propõe 2 alternativas de arquitetura.
2. **Plano Canônico (Turno 2)**: Escreve o plano estruturado de 7 seções (`playbooks/05-canonical-plan-template.md`).
3. **Execução com Subagentes (Turno 3+)**: Delega fatias independentes para subagentes isolados.
4. **Verificação e Revisão**: Exige testes passando, verificação E2E com Playwright (quando houver UI) e revisão adversarial Goldfish antes do merge.

---

### 3. Gestão de Backlog e Ciclo de Vida dos Planos (Playbook 08)

#### A. Os Quatro Fluxos de Engenharia
1. **Bugfixes (Via Rápida)**: Recebe o relato → analisa e planeja correção cirúrgica → implementa com TDD (teste falhando primeiro) → valida com testes e Playwright → encerra.
2. **Novas Features (Entrada no Backlog)**: Ideias novas não viram código na hora; entram em [`docs/backlog.md`](docs/backlog.md) com contexto e prioridade.
3. **Portão de Análise de Change Request (CR)**: Itens do backlog passam por análise de impacto técnico, raio de explosão e dependências. Aprovado → plano → implementação → verificação → arquivamento.
4. **Rejeição e Adiamento**: Demandas descartadas ou adiadas voltam ao backlog com justificativa técnica registrada.

#### B. Armazenamento e Arquivamento de Planos
* **Criação**: Todo plano de implementação é salvo em `docs/designs/YYYY-MM-DD <nome-do-plano>.md`.
* **Arquivamento**: Depois de implementado e verificado, o plano é movido para `docs/designs/old/YYYY-MM-DD <nome-do-plano>.md`.

[↑ Voltar ao topo](#indice)

---

<a id="6-lista-completa-de-skills-e-agentes"></a>
## 6. Lista completa de Skills e Agentes

<a id="10-personas-de-agentes-predefinidas"></a>
### 10 Personas de Agentes Predefinidas

Os templates em `agents/*.md` declaram `model: inherit` para manter portabilidade, e o `heimdall sync` projeta os modelos roteados de `config/agents.json` nas configurações nativas de cada harness (`~/.claude/agents/*.md` e `[agents.<persona>]` no `~/.codex/config.toml`).

| Persona | Nível de Capacidade | Papel e Responsabilidades | Skills Vinculadas |
| :--- | :--- | :--- | :--- |
| **`orchestrator`** | `deep_reasoning` | Coordena planejamento (`/grill-me`), decompõe tarefas, exige Playwright E2E, gera PRs, tria issues e coordena subagentes. | `grill-me`, `brainstorming`, `writing-plans`, `to-spec`, `to-tickets`, `wayfinder`, `domain-modeling`, `handoff`, `pstack-discipline`, `subagent-driven-development`, `dispatching-parallel-agents`, `using-git-worktrees`, `writing-skills`, `executing-plans`, `herdr`, `upstream-skill-sync`, `pr`, `triage`, `prototype`, `to-questionnaire` |
| **`frontend-designer`** | `high_polish_vision` | Garante leitura de design, hierarquia tipográfica, tokens, protótipos rápidos de UI e estética sem *AI slop*. | `taste-skill`, `brandkit`, `minimalist-skill`, `brutalist-skill`, `soft-skill`, `antislop-ui`, `antislop-human`, `stitch-skill`, `image-to-code-skill`, `imagegen-frontend-web`, `redesign-skill`, `modern-web-guidance`, `prototype` |
| **`mobile-designer`** | `responsive_flex_safety` | Segurança de viewport mobile (320px–430px), alvos de toque de 48px+, containers flex sem corte e assets responsivos. | `antislop-layoutmobile`, `antislop-human`, `antislop-ui`, `imagegen-frontend-mobile`, `taste-skill` |
| **`tester`** | `fast_verification` | Impõe TDD rigoroso e verificação real no navegador (Playwright). Rejeita falsas verificações (`curl`, `grep`, `tsc`). | `test-driven-development`, `verification-before-completion`, `systematic-debugging`, `executing-plans` |
| **`security-auditor`** | `deep_assurance_audit` | Probing HTTP diferencial por perfil de acesso, OWASP Top 10, auditoria AgentShield e detecção de padrões inseguros (Trail of Bits). | `strix-security`, `security-audit-sweep`, `owasp-security`, `cloudflare-security-audit`, `agentshield`, `agent-security-hardening`, `trailofbits-audit-context`, `trailofbits-insecure-defaults`, `trailofbits-triage-brocards` |
| **`database-architect`** | `schema_migration_safety` | Governa migrações não destrutivas, normalização, auditoria de planos de consulta (`EXPLAIN ANALYZE`) e pooling (Postgres/Supabase, SQLite, MySQL). | `postgres-best-practices`, `systematic-debugging`, `karpathy-guidelines` |
| **`code-sentinel`** | `surgical_restraint` | Simplicidade Karpathy: código mínimo e cirúrgico, remoção de código morto e comentários óbvios, módulos profundos e anti-slop. | `communication-doctrine`, `karpathy-guidelines`, `clean-code`, `codebase-design`, `ponytail`, `antislop`, `antislop-code`, `antislop-copywriting`, `antislop-human`, `finishing-a-development-branch`, `setup-ts-deep-modules` |
| **`reviewer`** | `adversarial_diff_eval` | Análise adversarial de diffs, profundidade de módulos, detecção de regressões silenciosas, revisão Thermo e validação cross-model. | `communication-doctrine`, `thermo`, `codebase-design`, `requesting-code-review`, `receiving-code-review`, `claude-collaborator`, `gemini-collaborator`, `codex-collaborator`, `using-superpowers`, `diagnosing-superpowers`, `output-skill` |
| **`modernizer`** | `legacy_migration_safety` | Modernização de código legado, upgrades de runtime, desacoplamento de dependências e migrações Strangler Fig com testes Golden Master. | `test-driven-development`, `verification-before-completion`, `systematic-debugging`, `improve-codebase-architecture`, `codebase-design`, `karpathy-guidelines`, `project-hygiene`, `output-skill`, `modern-web-guidance`, `upstream-skill-sync`, `setup-ts-deep-modules` |
| **`cloud-engineer`** | `infra_container_safety` | Containers (Docker, Compose), Kubernetes, Terraform, proxies reversos (Caddy, Nginx), CI/CD e assistentes interativos de setup (`wizard`). | `communication-doctrine`, `karpathy-guidelines`, `clean-code`, `systematic-debugging`, `project-hygiene`, `progressive-disclosure`, `wizard` |

---

<a id="inventario-de-skills-80-modulos-em-35-toolkits"></a>
### Inventário de Skills (80 Módulos em 35 Toolkits)

O Heimdall organiza as capacidades em **6 Suítes Multi-Skill Principais (51 módulos)** e **29 Toolkits Independentes (29 módulos)**:

#### Suítes Multi-Skill Principais (6 Suítes / 51 Módulos)

<details open>
<summary><b>1. Suíte de Engenharia Superpowers (15 módulos) — <a href="https://github.com/obra/superpowers">obra/superpowers</a></b></summary>

- `brainstorming`: Revela premissas ocultas e explora alternativas antes de fechar o design.
- `writing-plans`: Quebra entregas em tarefas pequenas com critérios de conclusão verificáveis.
- `executing-plans`: Executa planos passo a passo, travando diante de falhas inesperadas.
- `subagent-driven-development`: Delega tarefas grandes a subagentes isolados com escopo bem definido.
- `dispatching-parallel-agents`: Coordena múltiplos subagentes em paralelo em branches independentes.
- `test-driven-development`: Exige teste falhando antes da implementação, com combate aos 4 anti-padrões clássicos de teste.
- `systematic-debugging`: Isola causas raiz com loop rápido de reprodução, hipóteses falsificáveis e limpeza de logs.
- `verification-before-completion`: Exige suíte completa verde e prova real antes de declarar pronto.
- `finishing-a-development-branch`: Revisa higiene de branch, testes e documentação antes do merge.
- `using-git-worktrees`: Isola execuções paralelas em worktrees sem sujar a árvore principal.
- `requesting-code-review`: Prepara contexto de diff estruturado (incluindo divisão Standards vs. Spec) para revisão adversarial.
- `receiving-code-review`: Processa feedback de revisão com objetividade e valida cada correção.
- `using-superpowers`: Manual operacional multiagente para desenvolvimento de software complexo.
- `diagnosing-superpowers`: Diagnóstico e triagem de ferramentas e carregamento de skills.
- `writing-skills`: Criação de novas skills seguindo TDD de documentação e alavancas de clareza para agentes.

</details>

<details>
<summary><b>2. Estúdio de Design Taste (10 módulos) — <a href="https://github.com/Leonxlnx/taste-skill">Leonxlnx/taste-skill</a></b></summary>

- `taste-skill`: Direção de design coesa, tipografia com propósito e paleta fiel à marca.
- `brandkit`: Gestão de design tokens, assets fixos de marca e múltiplos temas.
- `brutalist-skill`: Layouts tipográficos ousados de alto contraste e tensão estrutural intencional.
- `minimalist-skill`: Layouts editoriais limpos com foco em tipografia, respiro e contenção.
- `soft-skill`: Micro-interações táteis, elevação sutil e transições orgânicas.
- `redesign-skill`: Evolução visual sistemática de interfaces legadas sem quebrar a lógica atual.
- `image-to-code-skill`: Tradução fiel de wireframes e mockups visuais para componentes de código.
- `stitch-skill`: Integração entre componentes e alinhamento responsivo de fluxos.
- `imagegen-frontend-web`: Geração de assets visuais otimizados para web.
- `imagegen-frontend-mobile`: Assets visuais dimensionados para telas e proporções mobile.

</details>

<details>
<summary><b>3. Suíte Anti-Slop (6 módulos) — <a href="https://github.com/miqdadbadjuber/anti-slop">miqdadbadjuber/anti-slop</a></b></summary>

- `antislop`: Barreira central contra texto genérico de IA, chavões vazios e enfeite inútil.
- `antislop-code`: Corta comentários redundantes, código morto defensivo e abstrações especulativas.
- `antislop-copywriting`: Bane buzzwords de IA e frases de preenchimento em textos de interface e docs.
- `antislop-ui`: Rejeita gradientes roxos genéricos, bordas padronizadas sem critério e dark mode sem motivo.
- `antislop-human`: Garante contraste WCAG AAA, HTML semântico e alvos interativos acessíveis.
- `antislop-layoutmobile`: Assegura flex responsivo sem cortes e área de toque confortável no mobile.

</details>

<details>
<summary><b>4. Pontes Cross-Model Bidirecionais (3 módulos)</b></summary>

- `claude-collaborator`: Delegação para Claude Opus / Sonnet em revisões arquiteturais profundas.
- `gemini-collaborator`: Delegação para Google Antigravity / Gemini em varreduras rápidas de contexto amplo.
- `codex-collaborator`: Delegação para OpenAI Codex CLI em revisões adversariais de código.

</details>

<details>
<summary><b>5. Suíte AppSec Trail of Bits (3 módulos) — <a href="https://github.com/trailofbits/skills">trailofbits/skills</a></b></summary>

- `trailofbits-audit-context`: Mapeamento rigoroso de premissas, garantias e dependências críticas.
- `trailofbits-insecure-defaults`: Detecção de padrões inseguros, fallbacks permissivos (*fail-open*) e exposições acidentais.
- `trailofbits-triage-brocards`: Triagem estruturada de relatos de vulnerabilidade com 7 critérios objetivos.

</details>

<details>
<summary><b>6. Suíte Matt Pocock Real Engineering (14 módulos) — <a href="https://github.com/mattpocock/skills">mattpocock/skills</a></b></summary>

- `codebase-design`: Vocabulário compartilhado para módulos profundos, interfaces, *seams*, adaptadores e localidade.
- `domain-modeling`: Modelagem ativa de domínio, manutenção de `GLOSSARY.md` e registro de ADRs.
- `improve-codebase-architecture`: Varre o código atrás de módulos rasos para aprofundar e gera relatórios visuais em HTML.
- `to-spec`: Transforma conversas em especificações formais com histórias de usuário, *seams* e decisões de teste.
- `to-tickets`: Quebra especificações em tickets verticais (*tracer bullets*) ordenados por dependência.
- `wayfinder`: Mapeia iniciativas grandes demais para uma sessão em mapas de decisões e fronteira ativa.
- `grill-me`: Entrevista implacável pela fronteira da árvore de decisões com busca autônoma de fatos no código.
- `handoff`: Compacta a sessão em documentos leves e datados no diretório temporário com contrato de skills sugeridas.
- `pr`: Escreve descrições visuais de Pull Request com diagramas/diffs, evidência Antes/Depois e risco de merge (*one-way* vs. *two-way door*).
- `triage`: Conduz issues e PRs externos por uma máquina de estados, validando reproduções e gerando briefs prontos para agentes.
- `wizard`: Gera scripts bash interativos passo a passo para tarefas que só um humano consegue fazer (chaves de API, dashboards, segredos de CI).
- `prototype`: Cria protótipos descartáveis rápidos (HTML único de lógica ou rota mínima de UI) para validar uma hipótese antes do código final.
- `to-questionnaire`: Transforma decisões que dependem de terceiros em questionários assíncronos objetivos em Markdown.
- `setup-ts-deep-modules`: Configura `dependency-cruiser` em repositórios TypeScript para impor limites de módulos profundos e bloquear ciclos.

</details>

#### Toolkits Independentes (29 Toolkits Curados / 29 Módulos)

<details open>
<summary><b>Explorar Toolkits Independentes</b></summary>

- **`thermo`**: Revisão de manutenibilidade focada em simplificação estrutural ("Code Judo"), fim de condicionais aninhadas e saúde modular.
- **`pstack-discipline`**: Disciplina de engenharia baseada em quatro pilares: provar que funciona, corrigir causa raiz, testar comportamento (não implementação) e subtrair antes de adicionar.
- **`communication-doctrine`**: Doutrina BLUF + Simplified Technical English (STE) para respostas, planos, reviews e handoffs.
- **`threat-modeling`**: Modelagem de ameaças STRIDE, fronteiras de confiança e validação de mitigações para APIs e infra.
- **`mcp-engineering`**: Padrões JSON-RPC 2.0, validação de schemas e transporte stdio/SSE para construir servidores MCP confiáveis.
- **`herdr`**: Controle de painéis, abas, workspaces e agentes persistentes no Herdr (`herdr` CLI e `herdr-app`).
- **`clean-code` (`ub-mode`)**: Engenharia Clean Code (Uncle Bob) com TDD rigoroso, interrogatório de premissas e metas objetivas de complexidade.
- **`ponytail`**: Pragmatismo sênior (Escada de Decisão de Dietrich Gebert): YAGNI, reuso interno, biblioteca padrão e recursos nativos da plataforma antes de qualquer abstração.
- **`karpathy-guidelines`**: Heurísticas de simplicidade do Karpathy: código cirúrgico, zero configurabilidade especulativa e respeito ao código vizinho que já funciona.
- **`caveman`**: Redução de tokens de conversa preservando código, comandos e diffs intactos.
- **`strix-security`**: Probing HTTP diferencial autônomo entre perfis Anônimo, Sem Privilégio e Administrador.
- **`security-audit-sweep`**: Auditoria de segurança em 4 fases cobrindo rotas, IAM, dependências e vazamento de segredos.
- **`owasp-security`**: Blindagem contra OWASP Top 10:2025, ASVS 5.0, LLM Top 10 e riscos de aplicações agênticas.
- **`cloudflare-security-audit`**: Segurança de borda, regras de WAF e fronteiras de CORS na Cloudflare.
- **`agentshield`**: Varredura local de configurações de agentes, hooks, permissões, servidores MCP e `SKILL.md` contra segredos, envenenamento de ferramentas e malware de persistência.
- **`agent-security-hardening`**: Endurecimento de fronteiras de confiança (`origem -> parser -> validador -> efeito colateral`) para runtimes de agentes e gateways MCP próprios.
- **`skill-stocktake`**: Auditoria determinística do inventário de skills (frontmatter, duplicatas, drift de catálogo, colisões de gatilho e duplicação com `AGENTS.md`) via `heimdall stocktake`.
- **`postgres-best-practices`**: Boas práticas curadas pela Supabase para modelagem PostgreSQL, índices, pooling e políticas RLS.
- **`progressive-disclosure`**: Padrão de 3 camadas alinhado à Anthropic e Google que reduz o overhead de prompt em >80% e evita proliferação desnecessária de subagentes.
- **`project-hygiene`**: Varredura de código morto, exports sem uso, dependências circulares e caches obsoletos.
- **`output-skill`**: Garante saídas completas sem reticências (`...`), blocos cortados ou truncamentos.
- **`ruminate`**: Minera históricos de sessões Claude/Gemini e telemetria de hooks para extrair correções recorrentes, instintos por projeto (`0.3–0.9`) e promoções globais após 2 repositórios.
- **`modern-web-guidance`**: Pacote oficial do Google Chrome para APIs web modernas (Baseline), Core Web Vitals (LCP/INP/CLS) e modernização de frontend.
- **`mcp-cleanup`**: Encerra processos MCP órfãos deixados por sessões fechadas abruptamente.
- **`mcp-sync`**: Resolve o template MCP do Heimdall para caminhos locais e sincroniza em todos os harnesses.
- **`upstream-skill-sync`**: Audita repositórios upstream em `config/skills.json` e classifica atualizações em 1:1 Seguro, Merge Seletivo ou Rejeitar.
- **`onboard`**: Entrevista única por workspace para registrar stack, comandos de teste/build/lint, alvo de deploy e rigor em `.heimdall/workspace.md`.
- **`scaffold-docs`**: Gera a documentação base de 14 arquivos do projeto (`PRD`, `APP_FLOW`, `DESIGN_SYSTEM`, `TRD`, `DATABASE`, `API`, `SECURITY`, `CODE_STYLE`, `IMPLEMENTATION_PLAN`, `TESTING`, `DEPLOYMENT`, `DECISIONS`, `PROGRESS`, mais `AGENTS.md` e `CLAUDE.md`) a partir do `/onboard`.
- **`council`**: Submete decisões arquiteturais ou PRs a um debate paralelo de 3 personas do Heimdall, sintetizando consensos e conflitos.

</details>

[↑ Voltar ao topo](#indice)

---

<a id="7-ferramentas-complementares"></a>
## 7. Ferramentas complementares

Para pareamento em múltiplos dispositivos, acompanhamento mobile e memória persistente de projeto, o Heimdall se integra com:

* **[Herdr (`herdr.dev`)](https://herdr.dev/)**: Gerenciador de workspaces e multiplexador de agentes escrito em Rust. Mantém sessões em segundo plano vivas mesmo se a conexão cair e mostra o status (`working`, `blocked`, `idle`). Modos recomendados:
  - **`herdr` (CLI / Core)**: Multiplexador leve no terminal (`herdr-core` / `hc`), ideal para terminal puro e ambientes remotos.
  - **`herdr-app`**: Aplicativo desktop nativo (Windows, macOS e Linux via GPUI/Vulkan) com abas, painéis divididos e acompanhamento visual dos agentes.
* **[OpenDesign (`open-design.ai`)](https://open-design.ai/)**: Canvas visual local e open-source para design com IA usando Claude Code, Codex ou Gemini como adaptadores.
* **[Moshi (`getmoshi.app`)](https://getmoshi.app/)**: Cliente mobile (iOS/Android) pareado com seu terminal. Envia notificação push quando o agente para em um portão de aprovação.
* **[Graphify (`github.com/Graphify-Labs/graphify`)](https://github.com/Graphify-Labs/graphify)**: Construtor local de grafo de conhecimento de código via Tree-sitter (40+ linguagens, custo zero de API), exportando direto para cofres do Obsidian.
* **[Obsidian (`obsidian.md`)](https://obsidian.md/)**: Base de conhecimento local em Markdown que serve como memória arquitetural externa para agentes de IA.
* **Heimdall HUD ([`tools/heimdall-hud.mjs`](tools/heimdall-hud.mjs))**: Barra de status de 2 linhas para **Claude Code** e **Google Antigravity (`agy`)** exibindo modelo, barra de contexto colorida, branch/arquivos sujos, tokens, custo e duração em 4 temas (`night-blue`, `heimdall`, `claude-warm`, `titanium`). No **Codex CLI**, configura o `[tui] status_line` nativo no `~/.codex/config.toml`.

[↑ Voltar ao topo](#indice)

---

<a id="licenca"></a>
## Licença

MIT © [Bernardo Paldes](https://github.com/bepaldes)

[↑ Voltar ao topo](#indice)
