# 📄 Documento de Especificação de Requisitos e Arquitetura de Software (SRS)
## Sistema Integrado de Gestão para Clínica de Psicologia (*PsicoClin*)
**Trabalho de Graduação (TG) – Engenharia de Software e Orientação a Objetos**

---

> [!NOTE]
> **Identificação do Documento:**
> * **Nome do Projeto:** Sistema *PsicoClin* (Aplicativo para Gestão Integrada de Clínica de Psicologia)
> * **Versão do Sistema:** 3.0.0 (Release Integrado Front-end Redesenhado + Back-end REST API)
> * **Módulos Centrais:** Dashboard Executivo de KPIs, Gestão de Pacientes, Gestão de Psicólogos, Grade Semanal Dinâmica e Prontuário com Evolução Clínica
> * **Metodologia:** Engenharia de Software (IEEE 830 / ISO/IEC 25010), Design System Moderno e POO em TypeScript

---

## 1. Visão Geral e Inovações da Versão 3.0

O **PsicoClin** é um ecossistema desenvolvido para modernizar e centralizar os atendimentos clínicos e administrativos de clínicas de psicologia. Na versão 3.0, o projeto passou por uma reformulação visual completa e pela criação de uma camada de **Back-end REST API**:

1. **Front-end Moderno com Painel de Indicadores (Dashboard):**
   - Métricas em tempo real de pacientes cadastrados, corpo clínico ativo, atendimentos previstos para o dia e taxa global de adesão/conclusão.
   - Gráficos visuais de distribuição por linhas teóricas (TCC, Psicanálise, Humanista, Gestalt-terapia).
   - Grade semanal visual e interativa que cruza horários de consultório com a agenda real dos profissionais.
   - Design moderno com componentes arredondados (`rounded-3xl`), sombras translúcidas, suporte a Modo Escuro (*Dark/Light mode*) e acessibilidade visual.

2. **Back-end Dedicado (REST API com Node.js + Express + TypeScript):**
   - Servidor com rotas de API para desacoplar a camada de persistência:
     - `GET /api/health` — Verificação de integridade do servidor.
     - `GET /api/patients`, `POST /api/patients`, `PUT /api/patients/:id`, `DELETE /api/patients/:id` — CRUD completo de pacientes.
     - `GET /api/psychologists`, `POST /api/psychologists`, `PUT /api/psychologists/:id`, `DELETE /api/psychologists/:id` — Gestão do corpo clínico e validação de CRP.
     - `GET /api/appointments`, `POST /api/appointments`, `PATCH /api/appointments/:id/status` — Agendamento inteligente, bloqueio anti-conflito de 50 minutos e registro de evolução de prontuário com conformidade à LGPD.

---

## 2. Perfis de Acesso do Sistema

| Perfil de Acesso | Descrição da Função | Ações Permitidas no Sistema |
|---|---|---|
| **Recepcionista / Atendente** | Responsável pela recepção e atendimento inicial. | Cadastrar e editar dados de pacientes, agendar e remarcar consultas, visualizar a grade semanal de ocupação. |
| **Psicólogo(a)** | Profissional de saúde mental responsável pelas intervenções terapêuticas. | Consultar a lista de suas consultas, acessar o prontuário eletrônico e preencher a evolução clínica da sessão. |
| **Administrador(a) da Clínica** | Responsável pela coordenação geral e gestão estratégica. | Cadastrar psicólogos, acompanhar o Dashboard de métricas e taxas de ocupação, emitir relatórios. |

---

## 3. Requisitos Funcionais (RF)

### 3.1 Módulo 0: Painel de Indicadores e Grade Semanal
* **RF00A - Dashboard de Métricas:** Exibir cards analíticos de pacientes ativos, psicólogos cadastrados, sessões do dia e taxa percentual de comparecimento.
* **RF00B - Grade Semanal da Agenda:** Exibir grade visual de segunda a sexta-feira distribuída por horários (08h às 18h), identificando automaticamente horários livres e sessões agendadas com distinção de modalidade (Presencial/Remoto).

### 3.2 Módulo 1: Gestão de Pacientes (CRUD 1)
* **RF01 - Cadastrar Paciente:** Inclusão de paciente com Nome Completo, CPF válido, Data de Nascimento, Telefone, E-mail e Queixa Principal.
* **RF02 - Consultar Pacientes:** Busca instantânea por Nome, número de CPF ou E-mail.
* **RF03 - Atualizar Paciente:** Edição completa de dados cadastrais.
* **RF04 - Inativar/Excluir Paciente:** Exclusão lógica mantendo integridade histórica.
* **RF05 - Prontuário Eletrônico:** Visualização e impressão do histórico de atendimentos e queixas.

### 3.3 Módulo 2: Gestão de Psicólogos (CRUD 2)
* **RF06 - Cadastrar Psicólogo:** Cadastro com Nome, E-mail, Telefone, CRP (formato 00/00000) e Linha Teórica de Atuação.
* **RF07 - Consultar Psicólogos:** Cards dinâmicos com distinção por cor da abordagem teórica (TCC, Psicanálise, Humanista, Gestalt).
* **RF08 - Atualizar Psicólogo:** Edição de dados cadastrais e de especialidade.
* **RF09 - Inativar Psicólogo:** Inativação lógica com bloqueio imediato de novos agendamentos.

### 3.4 Módulo 3: Gestão de Sessões e Ciclo de Atendimento (CRUD 3)
* **RF10 - Agendar Sessão:** Vínculo obrigatório de Paciente + Psicólogo + Data/Hora + Modalidade.
* **RF11 - Validação Anti-Conflito:** Bloqueio automático caso o profissional já possua atendimento marcado em janela de 50 minutos.
* **RF12 - Gestão do Ciclo de Vida da Sessão:** Transições de status: *Agendada* $\rightarrow$ *Confirmada* $\rightarrow$ *Em Atendimento* $\rightarrow$ *Concluída* / *Cancelada*.
* **RF13 - Registro de Evolução:** Conclusão de sessão com preenchimento obrigatório de notas clínicas que são incorporadas automaticamente ao prontuário do paciente.

---

## 4. Regras de Negócio (RN)

* **RN01 - Unicidade de CPF:** Rejeita cadastro de pacientes ativos com o mesmo documento.
* **RN02 - Unicidade de CRP:** Rejeita duplicidade de registro no Conselho Regional de Psicologia.
* **RN03 - Janela Mínima de 50 Minutos:** Impede sobreposição de horários para o mesmo terapeuta.
* **RN04 - Bloqueio de Horários Retroativos:** Não é permitido agendar sessões em horários anteriores ao atual.
* **RN05 - Sigilo Ético e LGPD:** As notas de evolução clínica são de acesso confidencial e registradas com autoria profissional.

---

## 5. Arquitetura Técnica e Como Executar

### 5.1 Estrutura de Diretórios
```
Projeto_Clinica/
├── backend/                       # Servidor REST API (Node.js + Express + TS)
│   ├── src/
│   │   ├── models.ts              # Interfaces e contratos de dados
│   │   ├── database.ts            # Camada de persistência e validação de regras de negócio
│   │   └── server.ts              # Endpoints HTTP da API REST
│   ├── package.json
│   └── tsconfig.json
├── meu-projeto-clinica/           # Aplicação Web Front-end (React + Vite + Tailwind)
│   ├── src/
│   │   ├── components/            # DashboardView, CalendarView, Managers e Modais
│   │   ├── domain/                # Classes de Domínio e POO (Patient, Psychologist, etc.)
│   │   ├── services/              # Camada de armazenamento e persistência
│   │   └── utils/                 # Validadores (CPF, CRP) e formatadores
│   ├── package.json
│   └── vite.config.ts
└── Documentacao_TG_Clinica_Psicologia.md  # Especificação completa de Engenharia de Software
```

### 5.2 Execução do Projeto

1. **Executar o Front-end (Interface Moderna):**
   ```bash
   cd meu-projeto-clinica
   npm run dev
   ```
   Acesse: `http://localhost:5173`

2. **Executar a API do Back-end (Opcional para integração REST):**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   Acesse: `http://localhost:3001/api/health`
