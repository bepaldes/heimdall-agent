# `heimdall-agent`

<p align="left">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square" alt="Licença: MIT" /></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%3E%3D18.0.0-339933.svg?style=flat-square&logo=node.js&logoColor=white" alt="Node >= 18" /></a>
  <a href="#10-personas-de-agentes-predefinidas"><img src="https://img.shields.io/badge/agents-10%20predefinidos-orange.svg?style=flat-square" alt="Agentes: 10 Predefinidos" /></a>
  <a href="#inventario-de-skills-68-modulos-em-7-toolkits"><img src="https://img.shields.io/badge/skills-7%20toolkits%20%2868%20m%C3%B3dulos%29-blueviolet.svg?style=flat-square" alt="Skills: 7 Toolkits (68 Módulos)" /></a>
  <a href="#ferramentas-e-runtimes-suportados"><img src="https://img.shields.io/badge/runtimes-Antigravity%20%7C%20Claude%20%7C%20Codex%20%7C%20Hermes%20%7C%20OpenClaw-black.svg?style=flat-square" alt="Runtimes" /></a>
</p>

Idioma / Language: [English](README.md) | **Português (Brasil)**

O Heimdall guarda toda a sua configuração de agentes de código em um único repositório e sincroniza **10 personas de agentes especializados** e **68 skills modulares** no Google Antigravity, Claude Code, OpenAI Codex CLI, Hermes Agent, OpenClaw, OpenDesign e Claude Desktop via junctions e symlinks, sem duplicar arquivos.

---

<a id="indice"></a>
## Índice

- [1. O que é o Heimdall](#1-o-que-e-o-heimdall)
- [2. O que muda na prática](#2-o-que-ele-faz)
- [3. Como funciona (arquivos, fluxo e hooks)](#3-como-funciona)
- [4. Como instalar](#4-como-instalar)
- [5. Como usar (CLI e comandos slash)](#5-como-usar)
- [6. Lista de agentes e skills](#6-lista-completa-de-skills-e-agentes)
- [7. Ferramentas complementares](#7-ferramentas-complementares)
- [Licença](#licenca)

---

<a id="1-o-que-e-o-heimdall"></a>
## 1. O que é o Heimdall

Quem usa mais de um cliente de IA no dia a dia acaba com prompts, skills e arquivos de MCP dessincronizados em várias pastas. O Heimdall mantém uma única cópia neste repositório e cria links nativos para cada ferramenta instalada no Windows, macOS e Linux.

O que ele sincroniza:
* **Skills Modulares**: 68 capacidades ativadas sob demanda (banco de dados, auditoria de segurança, design tokens, debugging, PRs, triagem de issues) que só carregam quando a tarefa pede, sem desperdiçar contexto.
* **Personas de Agentes Especializados**: 10 papéis predefinidos (`orchestrator`, `tester`, `frontend-designer`, `mobile-designer`, `reviewer`, `security-auditor`, `database-architect`, `code-sentinel`, `modernizer`, `cloud-engineer`), cada um com suas próprias permissões de ferramentas.
* **Regras compartilhadas (`AGENTS.md`)**: um padrão único em todos os harnesses para planejar antes de codar, exigir TDD, manter diffs pequenos e bloquear comandos perigosos.

[Voltar ao topo](#indice)

---

<a id="2-o-que-ele-faz"></a>
## 2. O que muda na prática

- Em tarefas maiores, o agente para antes de sair escrevendo código. Ele lê o repositório primeiro, faz perguntas diretas sobre o que falta decidir e mostra dois caminhos possíveis para você escolher.
- Os diffs ficam menores e mais limpos. As skills cortam comentários óbvios, wrappers desnecessários e telas genéricas de IA.
- Toda implementação começa por um teste falhando, e mudanças visuais passam por checagem real com Playwright no navegador, sem aceitar `curl 200` ou "parece ok".
- O code review roda em uma sessão limpa, que olha só para o git diff e para a spec, sem o viés da conversa anterior.
- Hooks de ciclo de vida bloqueiam `rm -rf /`, `curl | sh`, `git --no-verify`, `force push` na `main`, dev servers travados e `git add` de `.env` antes de rodarem.

### Hábitos incluídos

- Comunicação direta (`communication-doctrine`): resposta principal nas 1 ou 2 primeiras linhas e passos curtos no imperativo (até 20 palavras).
- Código enxuto (`pstack-discipline`, `karpathy-guidelines`, `thermo`, `ponytail`): prove que funciona, corrija a causa raiz, apague antes de adicionar e evite abstrações sem uso real.
- Higiene de contexto (`ruminate`, `handoff`, Context Sentinel): minera sessões antigas para extrair padrões por repositório e avisa antes do contexto degradar.
- Roteamento entre modelos (`heimdall sync-models`): distribui personas entre famílias de modelos (`claude`, `gemini`, `codex`, `glm`, `hunyuan`, `mimo`) sem ficar preso a um provedor.
- Layout do Herdr e HUD de terminal (`heimdall herdr`, `heimdall hud`): instala o layout `heimdall` no Herdr (temas claro/escuro, cockpit de sessões, monitor de skills, árvore de arquivos do git e atalhos de clipboard por SO), painel lateral Chrome opcional (`herdr-web-browser`) e barra de status de 2 linhas no terminal.

### IA padrão vs. Heimdall

| Área | Cliente de IA padrão | Com Heimdall |
| :--- | :--- | :--- |
| **Primeiro prompt** | Gera 300 linhas de código sem conferir nada. | Lê o repo, tira dúvidas críticas e propõe 2 caminhos primeiro. |
| **Respostas** | Enrolação, conclusão escondida no fim e passos vagos. | Veredito nas linhas 1 e 2; passos curtos e testáveis. |
| **Code review** | Aprova o próprio código com elogios vazios. | Revisor isolado avalia o diff puro e a spec sem ver o chat anterior. |
| **Tamanho do código** | Wrappers redundantes, código morto e flags especulativas. | Edições mínimas, foco na causa raiz, remover antes de adicionar. |
| **Verificação** | Diz "pronto" sem rodar a suíte inteira. | Teste falhando primeiro, suíte completa verde e Playwright para UI. |
| **Segurança** | Pode travar em dev server, rodar `rm -rf` ou dar `force push` na `main`. | Hooks de runtime e hook opcional `pre-push` no Git barram comandos perigosos. |
| **Configuração** | Prompts e MCPs diferentes em cada ferramenta. | Um repositório linkado via junctions/symlinks, checado por `doctor` e `stocktake`. |

[Voltar ao topo](#indice)

---

<a id="3-como-funciona"></a>
## 3. Como funciona (arquivos, fluxo e hooks)

### 1. Para onde os arquivos vão

A instalação cria junctions NTFS no Windows ou symlinks no macOS/Linux ligando este repositório às pastas de configuração de cada cliente:

| Origem no repo | Destino | Função |
| :--- | :--- | :--- |
| `skills/` | `~/.<ferramenta>/skills/` | 68 toolkits de domínio carregados sob demanda. |
| `agents/` | `~/.<ferramenta>/agents/` | 10 definições de personas de agentes especializados. |
| `hooks/` | `~/.claude/hooks/`<br>`~/.gemini/config/hooks.json`<br>`~/.codex/hooks.json` | Hooks de ciclo de vida para Claude Code, Antigravity e Codex CLI. |
| `hooks/git/` | `.git/hooks/` (opcional) | Hook nativo `pre-push` do Git para qualquer repositório. |
| `doctrine/AGENTS.md` | `~/.claude/CLAUDE.md`<br>`~/.gemini/GEMINI.md`<br>`~/.codex/AGENTS.md`<br>`~/.hermes/AGENTS.md` | Regras compartilhadas carregadas por cada harness. |
| `playbooks/` | `~/.<ferramenta>/playbooks/` | Guias de grilling, TDD, review, planos e backlog. |
| `commands/` | `~/.claude/commands/` | Comandos slash (`/orchestrator`, `/orchestrate`, `/plan`, `/grill-me`, `/council`). |
| `tools/` | Diretório no `PATH` | Scripts de ponte cross-model (`claude-bridge`, `gemini-bridge`, `codex-bridge`) e a CLI `heimdall`. |
| `docs/designs/` | Raiz do workspace | Planos ativos (`YYYY-MM-DD <nome>.md`); planos concluídos vão para `old/`. |
| `docs/backlog.md` | Raiz do workspace | Backlog do projeto e histórico de pedidos de mudança. |

### 2. Coordenador vs. revisor cego (Google EGM)

O Heimdall segue a separação de papéis do [`google/elephant-goldfish-model`](https://github.com/google/elephant-goldfish-model):

* A sessão principal e o [`orchestrator`](#10-personas-de-agentes-predefinidas) guardam o histórico completo e o contexto das decisões (Elephant).
* Os subagentes de revisão (`reviewer`) e diagnóstico (`tester`) começam do zero (Goldfish). Eles leem apenas o git diff, os arquivos alterados e os critérios de aceite, evitando viés da conversa anterior.
* O peso do processo acompanha o tamanho da tarefa:
  - Nível 1 (bugfix ou spike abaixo de 50 linhas): teste falhando primeiro, ajuste mínimo, sem burocracia.
  - Nível 2 (feature delimitada): alinhamento rápido no chat e revisão no final.
  - Nível 3 (arquitetural): plano salvo em `docs/designs/`, revisão em etapas e limite de 5 rodadas.
* Dentro do Herdr (`HERDR_ENV=1`), o Heimdall pode rodar o code review em outra família de modelo em um painel lateral temporário (`herdr pane split` -> `herdr agent prompt` -> `herdr pane close`). Fora do Herdr, usa subagentes isolados nativos.

### 3. Hooks de ciclo de vida

O script [`hooks/heimdall-hook.cjs`](hooks/heimdall-hook.cjs) não tem dependências externas e roda no Claude Code (`~/.claude/settings.json`), Google Antigravity (`~/.gemini/config/hooks.json`) e OpenAI Codex CLI (`~/.codex/hooks.json`):

* **`UserPromptSubmit`**: reforça respostas diretas (conclusão no começo e passos curtos no imperativo) a cada prompt.
* **`PreToolUse` (Bash/PowerShell)**:
  - Bloqueia comandos destrutivos como `rm -rf /` e `rmdir /s /q C:\`.
  - Bloqueia pipe para shell (`curl | sh`, `wget | bash`) e bypass de hooks (`git --no-verify`, `git commit -n`), ignorando textos dentro de aspas em mensagens de commit.
  - Bloqueia dev servers que ficam rodando em segundo plano (`npm run dev`, `vite`, `next dev`, `uvicorn`, `python manage.py runserver`) para que a verificação use apenas testes e builds que terminam sozinhos.
  - Bloqueia `git push --force` em `main`, `master`, `release` e `production`, mas permite em branches de feature com aviso.
  - Bloqueia `git add` em `.env`, `id_rsa` e `*.pem`.
  - Acompanha o número de turnos e o consumo estimado de contexto, avisando ao passar de 75% ou 40 turnos.
* **`PreToolUse` (Write/Edit e Read)**:
  - Avisa quando um único arquivo de código gerado passa de 800 linhas (HTML, SVG e OpenDesign ficam de fora).
  - GateGuard opcional (`HEIMDALL_GATEGUARD=1`): quando ativado, impede editar um arquivo existente antes de lê-lo na sessão atual.
* **`PreCompact`**: limpa contadores da sessão e lembra o agente de salvar tarefas abertas e decisões em disco antes da compactação.
* **Hook `pre-push` do Git** ([`hooks/git/pre-push`](hooks/git/pre-push)): hook opcional que bloqueia push não fast-forward em `main` ou `master` em qualquer terminal.

[Voltar ao topo](#indice)

---

<a id="4-como-instalar"></a>
## 4. Como instalar

### Opção 1: Pedir para sua IA instalar (1 prompt)

Cole este prompt no Claude Code, Antigravity, Codex CLI, Cursor ou Hermes:

```text
Read https://raw.githubusercontent.com/bepaldes/heimdall-agent/main/INSTALL.md and install Heimdall for me.
```

O agente pede confirmação, checa as ferramentas instaladas (`node setup.mjs --audit`), deixa você escolher o perfil, executa `setup.mjs` e valida tudo com `node setup.mjs doctor`.

### Opção 2: Instalar pelo terminal

```powershell
# 1. Clonar o repositório
git clone https://github.com/bepaldes/heimdall-agent.git
cd heimdall-agent

# 2. Vincular tudo nos harnesses detectados
node setup.mjs --clean --link --yes
```

Rode `node setup.mjs` (ou `heimdall`) sem flags para abrir o menu interativo.

### Perfis

| Perfil | Skills | Agentes Predefinidos | O que inclui | Bom para |
| :--- | :---: | :---: | :--- | :--- |
| **`full`** *(Padrão)* | 68 | 10 | Tudo: planejamento, arquitetura, design, segurança, banco e higiene. | Uso diário em todas as ferramentas |
| **`minimal`** | 18 | 4 | 4 personas centrais (`orchestrator`, `tester`, `code-sentinel`, `reviewer`) e skills essenciais. | Máquinas mais leves ou limites menores de contexto |
| **`security`** | 13 | 4 | AppSec e segurança de agentes (`orchestrator`, `security-auditor`, `tester`, `reviewer`). | Auditorias de segurança e hardening |
| **`design`** | 13 | 4 | UI web e mobile (`orchestrator`, `frontend-designer`, `mobile-designer`, `code-sentinel`). | Frontend e design systems |

Exemplo:
```powershell
node setup.mjs --profile minimal --link --clean --yes
```

<a id="ferramentas-e-runtimes-suportados"></a>
### Ferramentas e runtimes suportados

| Ferramenta | Detecção | Integração |
| :--- | :--- | :--- |
| **Claude Code CLI** | `claude` no PATH | Linka `~/.claude/skills`, `agents`, `commands`, `hooks` e registra hooks no `settings.json` |
| **Google Antigravity** | `agy` no PATH | Linka `~/.gemini/skills`, `agents`, `.agents/` e registra hooks em `~/.gemini/config/hooks.json` |
| **OpenAI Codex CLI** | `codex` no PATH | Linka `~/.codex/skills`, `agents`, `AGENTS.md` e registra hooks em `~/.codex/hooks.json` |
| **Hermes Agent** | `hermes` no PATH / LocalAppData | Linka `%LOCALAPPDATA%\hermes\skills` e `external_dirs` no `config.yaml` |
| **OpenClaw** | `openclaw` no PATH | Linka `~/.openclaw/skills` e `AGENTS.md` / `SOUL.md` |
| **OpenDesign** | `open-design` no PATH / `.opendesign` | Pula o grilling inicial em canvas visual, preserva `data-od-*` e aplica skills de UI |
| **Claude Desktop** | `%APPDATA%\Claude` | Configura Context7 MCP e playbooks no `claude_desktop_config.json` |

### Configuração de servidores MCP

Rodar servidores MCP via `npx` no Windows abre wrappers (`cmd.exe` + `node.exe`) que costumam ficar órfãos depois que a sessão fecha. O Heimdall evita isso instalando os pacotes globalmente e gravando o caminho direto do `node.exe` em cada harness.

1. O setup instala `@upstash/context7-mcp` (documentação de bibliotecas) e `chrome-devtools-mcp` (profiling de navegador) globalmente via `npm install -g`.
2. `scripts/resolve-mcp.mjs` lê `config/mcp.template.json`, descobre os caminhos locais e gera `config/mcp.resolved.json`.
3. O sync mescla apenas os servidores do Heimdall em cada harness instalado, sem mexer nos seus MCPs manuais (como `skiff`):
   - Gemini: `~/.gemini/config/mcp_config.json`
   - Claude Code: `~/.claude/settings.json`
   - Codex CLI: `~/.codex/config.toml`
   - Hermes: `%LOCALAPPDATA%\hermes\config.yaml`

Comandos MCP do dia a dia:

```powershell
# Re-resolver caminhos e sincronizar nos harnesses instalados
/mcp-sync

# Encerrar processos MCP órfãos de sessões que travaram
/mcp-cleanup
```

Para desligar um servidor pesado (como `chrome-devtools`), coloque `"disabled": true` em `config/mcp.template.json` e rode `/mcp-sync`.

[Voltar ao topo](#indice)

---

<a id="5-como-usar"></a>
## 5. Como usar (CLI e comandos slash)

### 1. Comandos CLI (`heimdall` ou `node setup.mjs`)

O instalador coloca o comando `heimdall` no seu `PATH`. `heimdall` e `node setup.mjs` aceitam os mesmos comandos:

```powershell
# Sincronizar skills, agentes, hooks, MCP e HUD nas ferramentas instaladas
heimdall sync

# Listar ferramentas detectadas, endpoints ativos e contagem de skills
heimdall audit

# Checar links, entrypoints MCP, hooks e scan opcional do AgentShield
heimdall doctor
heimdall doctor --security
heimdall doctor --json

# Auditar skills (frontmatter, duplicatas, drift de catálogo e colisão de gatilhos)
heimdall stocktake
heimdall stocktake --changed --json

# Gerar e abrir um relatório HTML estático de diagnóstico (sem servidor)
heimdall dashboard
heimdall dashboard --no-open

# Aplicar ou resetar allowlists de comandos autônomos
heimdall permissions --preset safe-dev
heimdall permissions --preset full-autonomous
heimdall permissions --reset

# Criar uma nova skill já registrada no catálogo e na documentação
heimdall create-skill minha-skill --category "Collaboration & Process" --profile minimal

# Atualizar modelos disponíveis a partir do provedor ou proxy ativo
heimdall sync-models

# Configurar Herdr-App (clipboard, layout, temas, cockpit e monitor de skills)
heimdall herdr

# Ativar, desativar ou trocar o tema da HUD de 2 linhas
heimdall hud
heimdall hud --on --theme night-blue
heimdall hud --off

# Listar todas as skills e seus repositórios de origem
heimdall skills

# Ver o protocolo de atualização upstream de uma skill
heimdall update-skill ponytail
heimdall update-skill all

# Remover links do Heimdall de todos os harnesses
heimdall uninstall
```

#### Flags mais usadas

| Flag | Padrão | O que faz | Exemplo |
| :--- | :---: | :--- | :--- |
| `--profile <nome>` | `full` | Escolhe `full`, `minimal`, `security` ou `design`. | `heimdall --profile minimal` |
| `--agents <alvos>` | `all` | Limita a ferramentas específicas (`claude`, `gemini`, `codex`, `hermes`, `openclaw`, `vscode`, `desktop`, `all`). | `heimdall --agents claude,vscode` |
| `herdr` / `--herdr` | `false` | Configura atalhos de clipboard por SO e instala o layout e temas `heimdall` no Herdr-App. | `heimdall herdr` |
| `--theme <nome>` | `night-blue` | Tema da HUD: `night-blue`, `heimdall`, `claude-warm` ou `titanium`. | `heimdall hud --theme claude-warm` |
| `--no-hud` | `false` | Pula a configuração da HUD durante o install ou sync. | `heimdall --no-hud` |
| `--link` | `true` | Usa junctions NTFS (Windows) ou symlinks (macOS/Linux). | `heimdall --link` |
| `--clean` | `false` | Limpa skills antigas da pasta de destino antes de linkar. | `heimdall --clean` |
| `--dry-run` | `false` | Mostra o que seria feito sem gravar nada em disco. | `heimdall --dry-run` |
| `-y`, `--yes` | `false` | Pula os prompts interativos. | `heimdall --yes` |

---

### 2. Comandos slash e orquestração

* **Claude Code CLI**: `/orchestrator <tarefa>` (ou `/orchestrate`), `/plan <feature>`, `/grill-me`, `/council <proposta>`.
* **Google Antigravity**: mencione `@orchestrator` ou use `/plan` e `/grill-me`.
* **Codex CLI e Hermes**: o `AGENTS.md` aplica as mesmas regras de planejamento e revisão automaticamente.

```mermaid
flowchart TD
    A["Pedido"] --> B["1. Alinhamento (/grill-me)"]
    B -->|Escopo e dúvidas| C["Aprovação"]
    C --> D["2. Plano (/plan)"]
    D --> E["3. Subagentes"]
    E --> F["tester (TDD)"]
    E --> G["designer (UI)"]
    E --> H["code-sentinel (diff mínimo)"]
    F & G & H --> I["4. Verificação e Review"]
    I --> J["Playwright E2E"]
    I --> K["Code Review Cego (Goldfish)"]
    J & K --> L["Concluído"]
```

### 3. Backlog e ciclo de planos (Playbook 08)

- **Bugfixes**: reproduza com um teste falhando, aplique a menor correção possível, rode a suíte completa e Playwright (se houver UI).
- **Features novas**: registre em [`docs/backlog.md`](docs/backlog.md), avalie impacto e dependências, depois planeje e implemente.
- **Arquivos de plano**: salve planos ativos em `docs/designs/YYYY-MM-DD <nome>.md` e mova para `docs/designs/old/` depois de verificados.

[Voltar ao topo](#indice)

---

<a id="6-lista-completa-de-skills-e-agentes"></a>
## 6. Lista de agentes e skills

<a id="10-personas-de-agentes-predefinidas"></a>
### 10 Personas de Agentes Predefinidas

Os arquivos em `agents/*.md` usam `model: inherit` para continuarem portáteis. O comando `heimdall sync` projeta os modelos de `config/agents.json` em `~/.claude/agents/*.md` e `~/.codex/config.toml`.

| Persona | Nível | Papel | Skills vinculadas |
| :--- | :--- | :--- | :--- |
| **`orchestrator`** | `deep_reasoning` | Planejamento, entrevistas de requisitos, divisão de tarefas, PRs, triagem e subagentes. | `grill-me`, `brainstorming`, `writing-plans`, `to-spec`, `to-tickets`, `wayfinder`, `domain-modeling`, `handoff`, `pstack-discipline`, `subagent-driven-development`, `dispatching-parallel-agents`, `using-git-worktrees`, `writing-skills`, `executing-plans`, `herdr`, `upstream-skill-sync`, `pr`, `triage`, `prototype`, `to-questionnaire` |
| **`frontend-designer`** | `high_polish_vision` | UI web, tipografia, design tokens e protótipos rápidos de interface. | `taste-skill`, `brandkit`, `minimalist-skill`, `brutalist-skill`, `soft-skill`, `antislop-ui`, `antislop-human`, `stitch-skill`, `image-to-code-skill`, `imagegen-frontend-web`, `redesign-skill`, `modern-web-guidance`, `prototype` |
| **`mobile-designer`** | `responsive_flex_safety` | Viewports mobile (320px a 430px), alvos de toque de 48px+ e layouts flex sem corte. | `antislop-layoutmobile`, `antislop-human`, `antislop-ui`, `imagegen-frontend-mobile`, `taste-skill` |
| **`tester`** | `fast_verification` | TDD rigoroso e testes reais com Playwright. Rejeita verificações rasas. | `test-driven-development`, `verification-before-completion`, `systematic-debugging`, `executing-plans` |
| **`security-auditor`** | `deep_assurance_audit` | Testes HTTP por nível de acesso, OWASP, scan AgentShield e auditoria de defaults inseguros. | `strix-security`, `security-audit-sweep`, `owasp-security`, `cloudflare-security-audit`, `agentshield`, `agent-security-hardening`, `trailofbits-audit-context`, `trailofbits-insecure-defaults`, `trailofbits-triage-brocards` |
| **`database-architect`** | `schema_migration_safety` | Migrações seguras, índices, `EXPLAIN ANALYZE` e pooling de conexões. | `postgres-best-practices`, `systematic-debugging`, `karpathy-guidelines` |
| **`code-sentinel`** | `surgical_restraint` | Edições mínimas, remoção de código morto, limites de módulos profundos e limpeza de AI slop. | `communication-doctrine`, `karpathy-guidelines`, `clean-code`, `codebase-design`, `ponytail`, `antislop`, `antislop-code`, `antislop-copywriting`, `antislop-human`, `finishing-a-development-branch`, `setup-ts-deep-modules` |
| **`reviewer`** | `adversarial_diff_eval` | Review cego de diffs, detecção de falhas silenciosas, code smells e revisões cross-model. | `communication-doctrine`, `thermo`, `codebase-design`, `requesting-code-review`, `receiving-code-review`, `claude-collaborator`, `gemini-collaborator`, `codex-collaborator`, `using-superpowers`, `diagnosing-superpowers`, `output-skill` |
| **`modernizer`** | `legacy_migration_safety` | Refatoração de legado, upgrades de runtime e migrações Strangler Fig com testes de caracterização. | `test-driven-development`, `verification-before-completion`, `systematic-debugging`, `improve-codebase-architecture`, `codebase-design`, `karpathy-guidelines`, `project-hygiene`, `output-skill`, `modern-web-guidance`, `upstream-skill-sync`, `setup-ts-deep-modules` |
| **`cloud-engineer`** | `infra_container_safety` | Docker, Compose, Kubernetes, Terraform, Caddy/Nginx, CI/CD e wizards de setup. | `communication-doctrine`, `karpathy-guidelines`, `clean-code`, `systematic-debugging`, `project-hygiene`, `progressive-disclosure`, `wizard` |

---

<a id="inventario-de-skills-68-modulos-em-7-toolkits"></a>
### Inventário de Skills (68 Módulos em 7 Toolkits)

O Heimdall organiza todas as **68 skills modulares** em **7 Domínios de Uso** alinhados ao ciclo de engenharia (os repositórios upstream continuam rastreados por skill em [`config/skills.json`](config/skills.json)):

<details open>
<summary><b>1. Onboarding, Descoberta e Planejamento (11 módulos)</b></summary>

- [`onboard`](skills/onboard/SKILL.md): Faz uma entrevista rápida por projeto para salvar stack, comandos de teste/build e deploy em `.heimdall/workspace.md`.
- [`scaffold-docs`](skills/scaffold-docs/SKILL.md): Gera a documentação base de 14 arquivos do projeto mais `AGENTS.md` e `CLAUDE.md` a partir do `/onboard`.
- [`wayfinder`](skills/wayfinder/SKILL.md): Mapeia estrutura, pontos de entrada e fronteiras de dependência do repositório antes de editar.
- [`brainstorming`](skills/brainstorming/SKILL.md): Levanta premissas escondidas e compara opções antes de fechar o design.
- [`grill-me`](skills/grill-me/SKILL.md): Entrevista interativa de requisitos que resolve trade-offs antes de escrever código.
- [`to-questionnaire`](skills/to-questionnaire/SKILL.md): Transforma decisões que dependem de terceiros em questionários assíncronos em Markdown.
- [`to-spec`](skills/to-spec/SKILL.md): Transforma a conversa em uma spec formal com histórias de usuário, *seams* e estratégia de testes.
- [`to-tickets`](skills/to-tickets/SKILL.md): Divide a spec em tickets ordenados e autocontidos para implementação.
- [`writing-plans`](skills/writing-plans/SKILL.md): Quebra o trabalho em tarefas pequenas com critérios claros de conclusão.
- [`prototype`](skills/prototype/SKILL.md): Cria protótipos descartáveis rápidos (HTML único ou rota mínima) para testar uma ideia antes do código final.
- [`wizard`](skills/wizard/SKILL.md): Gera scripts bash interativos para tarefas manuais (chaves de API, dashboards, segredos de CI, cutovers).

</details>

<details>
<summary><b>2. Arquitetura, Qualidade de Código e Restrição (10 módulos)</b></summary>

- [`domain-modeling`](skills/domain-modeling/SKILL.md): Modelagem de domínio, manutenção de `GLOSSARY.md` e ADRs.
- [`codebase-design`](skills/codebase-design/SKILL.md): Vocabulário comum para módulos profundos, interfaces, *seams*, adaptadores e localidade.
- [`improve-codebase-architecture`](skills/improve-codebase-architecture/SKILL.md): Encontra módulos rasos para aprofundar e gera relatórios visuais em HTML.
- [`setup-ts-deep-modules`](skills/setup-ts-deep-modules/SKILL.md): Configura `dependency-cruiser` em projetos TypeScript para exigir imports apenas pelos entry points e bloquear ciclos.
- [`postgres-best-practices`](skills/postgres-best-practices/SKILL.md): Guia da Supabase para schemas PostgreSQL, índices, connection pooling e políticas RLS.
- [`clean-code`](skills/clean-code/SKILL.md) (`ub-mode`): Práticas de Clean Code do Uncle Bob com TDD e limites claros de complexidade.
- [`karpathy-guidelines`](skills/karpathy-guidelines/SKILL.md): Código mínimo, sem opções especulativas, deixando claro o que foi assumido e sem mexer no que não foi pedido.
- [`ponytail`](skills/ponytail/SKILL.md): Ordem prática de decisão: YAGNI, reuso no próprio repo, biblioteca padrão e recursos nativos antes de instalar dependências.
- [`pstack-discipline`](skills/pstack-discipline/SKILL.md): Quatro regras práticas: provar que funciona, corrigir a causa raiz, testar comportamento (não internos) e subtrair antes de adicionar.
- [`project-hygiene`](skills/project-hygiene/SKILL.md): Acha código morto, exports sem uso, dependências circulares e caches velhos.

</details>

<details>
<summary><b>3. Execução, Testes e Entrega (9 módulos)</b></summary>

- [`executing-plans`](skills/executing-plans/SKILL.md): Executa o plano passo a passo e para se algum comando der resultado inesperado.
- [`subagent-driven-development`](skills/subagent-driven-development/SKILL.md): Divide tarefas grandes entre subagentes isolados com escopo fechado.
- [`dispatching-parallel-agents`](skills/dispatching-parallel-agents/SKILL.md): Roda subagentes independentes em paralelo em branches separadas.
- [`using-git-worktrees`](skills/using-git-worktrees/SKILL.md): Isola trabalho paralelo em worktrees sem sujar a árvore principal.
- [`test-driven-development`](skills/test-driven-development/SKILL.md): Exige teste falhando antes do código, testes na interface pública e proteção contra testes acoplados ou tautológicos.
- [`systematic-debugging`](skills/systematic-debugging/SKILL.md): Monta um loop rápido de reprodução, lista 3 a 5 hipóteses falsificáveis, marca logs temporários e limpa tudo ao final.
- [`verification-before-completion`](skills/verification-before-completion/SKILL.md): Exige testes passando e checagem real antes de dar a tarefa por encerrada.
- [`finishing-a-development-branch`](skills/finishing-a-development-branch/SKILL.md): Revisa branch, testes e documentação antes do merge.
- [`pr`](skills/pr/SKILL.md): Escreve descrições visuais de PR com diagramas ou diffs, evidência Antes/Depois e risco de merge.

</details>

<details>
<summary><b>4. Frontend, UI/UX e Acessibilidade (5 módulos)</b></summary>

- [`impeccable`](skills/impeccable/SKILL.md): Skill principal de design de frontend, direção visual (`/typeset`, `/layout`, `/colorize`, `/distill`, `/bolder`, `/quieter`), extração de `DESIGN.md` e revisão pré-entrega (`/critique`, `/audit`, `/polish`, `/harden`).
- [`ui-ux-pro-max`](skills/ui-ux-pro-max/SKILL.md): Base local pesquisável de sistemas de design (paletas, fontes, gráficos, diretrizes UX e 23 stacks) para semear `DESIGN.md` em projetos novos.
- [`modern-web-guidance`](skills/modern-web-guidance/SKILL.md): Pacote do Google Chrome para APIs web Baseline, Core Web Vitals e modernização de frontend.
- [`antislop-human`](skills/antislop-human/SKILL.md): Garante contraste WCAG, navegação por teclado, foco visível e HTML semântico.
- [`antislop-layoutmobile`](skills/antislop-layoutmobile/SKILL.md): Evita scroll horizontal, texto cortado e botões pequenos demais no celular.

</details>

<details>
<summary><b>5. Revisão, Qualidade e Comunicação (11 módulos)</b></summary>

- [`requesting-code-review`](skills/requesting-code-review/SKILL.md): Prepara o diff (incluindo arquivos untracked) e separa o review nos eixos Standards e Spec.
- [`receiving-code-review`](skills/receiving-code-review/SKILL.md): Avalia comentários de review com objetividade e verifica cada ajuste.
- [`council`](skills/council/SKILL.md): Roda 3 personas do Heimdall em paralelo sobre uma proposta ou PR e resume onde concordam e onde divergem.
- [`thermo`](skills/thermo/SKILL.md): Revisão de manutenibilidade focada em cortar camadas inúteis, achatar `if/else` aninhados e manter módulos saudáveis.
- [`triage`](skills/triage/SKILL.md): Organiza issues e PRs externos no GitHub, reproduz bugs e escreve briefs prontos para agentes.
- [`antislop`](skills/antislop/SKILL.md): Filtro principal contra layouts genéricos de IA, efeitos sem propósito e números inventados.
- [`antislop-code`](skills/antislop-code/SKILL.md): Remove comentários óbvios, código morto e abstrações especulativas.
- [`antislop-copywriting`](skills/antislop-copywriting/SKILL.md): Corta travessões, chavões de IA, enrolação e números sem fonte em textos e READMEs.
- [`communication-doctrine`](skills/communication-doctrine/SKILL.md): Respostas com conclusão no início (BLUF) e passos curtos no imperativo sem termos vagos.
- [`caveman`](skills/caveman/SKILL.md): Corta enrolação na conversa mantendo código, comandos e diffs completos.
- [`output-skill`](skills/output-skill/SKILL.md): Evita saídas cortadas com `...` ou blocos de código incompletos.

</details>

<details>
<summary><b>6. Segurança e Auditoria AppSec (10 módulos)</b></summary>

- [`owasp-security`](skills/owasp-security/SKILL.md): Checagens baseadas no OWASP Top 10:2025, ASVS 5.0, LLM Top 10 e riscos em agentes.
- [`threat-modeling`](skills/threat-modeling/SKILL.md): Modelagem STRIDE, mapa de fronteiras de confiança e checagem de mitigações em APIs e infra.
- [`security-audit-sweep`](skills/security-audit-sweep/SKILL.md): Auditoria em 4 etapas cobrindo rotas, permissões IAM, dependências e vazamento de segredos.
- [`strix-security`](skills/strix-security/SKILL.md): Testa endpoints HTTP com perfis anônimo, comum e admin para achar falhas de autorização.
- [`cloudflare-security-audit`](skills/cloudflare-security-audit/SKILL.md): Revisa regras de borda, WAF e CORS na Cloudflare.
- [`trailofbits-audit-context`](skills/trailofbits-audit-context/SKILL.md): Mapeia premissas de segurança, invariantes e dependências críticas.
- [`trailofbits-insecure-defaults`](skills/trailofbits-insecure-defaults/SKILL.md): Encontra configurações *fail-open* e permissões abertas demais.
- [`trailofbits-triage-brocards`](skills/trailofbits-triage-brocards/SKILL.md): Avalia relatos de vulnerabilidade com 7 critérios objetivos.
- [`agentshield`](skills/agentshield/SKILL.md): Scanner local de configurações de agentes, hooks, permissões, servidores MCP e `SKILL.md` (segredos, tool poisoning, taint flows, persistência).
- [`agent-security-hardening`](skills/agent-security-hardening/SKILL.md): Reforça fronteiras de confiança (`origem -> parser -> validador -> efeito colateral`) em runtimes próprios de agentes e gateways MCP.

</details>

<details>
<summary><b>7. Multi-Agente, MCP e Operação de Skills (12 módulos)</b></summary>

- [`herdr`](skills/herdr/SKILL.md): Controla painéis, abas, workspaces e agentes persistentes no Herdr (`herdr` CLI e `herdr-app`).
- [`handoff`](skills/handoff/SKILL.md): Escreve um resumo curto de passagem de bastão para uma nova sessão continuar sem perder contexto.
- [`ruminate`](skills/ruminate/SKILL.md): Minera históricos do Claude e Gemini mais telemetria de hooks para achar correções repetidas, instintos por repositório e guardrails desligados.
- [`progressive-disclosure`](skills/progressive-disclosure/SKILL.md): Carrega instruções de skills sob demanda em vez de jogar tudo no prompt inicial e evita abrir subagentes à toa.
- [`using-superpowers`](skills/using-superpowers/SKILL.md): Coordena fluxos multiagente em tarefas maiores.
- [`diagnosing-superpowers`](skills/diagnosing-superpowers/SKILL.md): Diagnostica problemas de carregamento de skills e setup de harnesses.
- [`writing-skills`](skills/writing-skills/SKILL.md): Cria e testa skills com escrita direta, palavras-âncora e remoção de instruções inúteis.
- [`skill-stocktake`](skills/skill-stocktake/SKILL.md): Auditoria determinística de frontmatter, nomes duplicados, drift de catálogo, colisões de gatilho e duplicação com `AGENTS.md` via `heimdall stocktake`.
- [`upstream-skill-sync`](skills/upstream-skill-sync/SKILL.md): Audita repositórios upstream em `config/skills.json` e separa atualizações em 1:1 Seguro, Merge Seletivo ou Rejeitar.
- [`mcp-engineering`](skills/mcp-engineering/SKILL.md): Regras de JSON-RPC 2.0, validação de schemas e transporte stdio/SSE para servidores MCP.
- [`mcp-sync`](skills/mcp-sync/SKILL.md): Resolve `config/mcp.template.json` para caminhos locais e sincroniza nos harnesses instalados.
- [`mcp-cleanup`](skills/mcp-cleanup/SKILL.md): Encerra processos MCP órfãos de sessões encerradas à força.

</details>

[Voltar ao topo](#indice)

---

<a id="7-ferramentas-complementares"></a>
## 7. Ferramentas complementares

* **[Herdr (`herdr.dev`)](https://herdr.dev/)**: Gerenciador de workspaces e multiplexador em Rust que mantém sessões de agentes vivas mesmo se a conexão cair e mostra o status (`working`, `blocked`, `idle`). Disponível como `herdr` CLI (`herdr-core` / `hc`) e `herdr-app` desktop.
* **[OpenDesign (`open-design.ai`)](https://open-design.ai/)**: Canvas visual local para design com IA usando Claude Code, Codex ou Gemini como adaptadores.
* **[Moshi (`getmoshi.app`)](https://getmoshi.app/)**: App mobile (iOS/Android) que manda notificação push quando o agente para esperando sua aprovação.
* **[Graphify (`github.com/Graphify-Labs/graphify`)](https://github.com/Graphify-Labs/graphify)**: Gera grafos de dependência de código localmente com Tree-sitter (40+ linguagens, sem custo de API) e exporta para o Obsidian.
* **[Obsidian (`obsidian.md`)](https://obsidian.md/)**: Cofre Markdown local que guarda mapas do Graphify e notas persistentes do projeto.
* **Heimdall HUD ([`tools/heimdall-hud.mjs`](tools/heimdall-hud.mjs))**: Barra de status de 2 linhas para Claude Code e Google Antigravity (`agy`) com modelo, barra de contexto, status do git, tokens, custo e duração em 4 temas (`night-blue`, `heimdall`, `claude-warm`, `titanium`). No Codex CLI, `heimdall hud` configura o `[tui] status_line` nativo no `~/.codex/config.toml`.

[Voltar ao topo](#indice)

---

<a id="licenca"></a>
## Licença

MIT © [Bernardo Paldes](https://github.com/bepaldes)

[Voltar ao topo](#indice)
