# 📄 Documento de Especificação de Requisitos de Software (SRS)
## Sistema de Gestão para Clínica de Psicologia (*PsicoClin*)
**Trabalho de Graduação (TG) – Engenharia de Software e Orientação a Objetos**

---

> [!NOTE]
> **Identificação do Documento:**
> * **Nome do Projeto:** Sistema *PsicoClin* (Aplicativo para Gestão de Clínica de Psicologia)
> * **Módulos Centrais:** 3 Módulos de Gestão (Pacientes, Psicólogos e Gestão/Agendamento de Sessões)
> * **Versão:** 2.2.0
> * **Metodologia:** Engenharia de Software (IEEE 830 / ISO/IEC 25010) e Programação Orientada a Objetos

---

## 1. Visão Geral e Escopo do Projeto

### 1.1 Objetivo do Sistema
O **PsicoClin** é um sistema computacional desenvolvido para modernizar, organizar e centralizar os atendimentos e a rotina administrativa de uma clínica de psicologia. O software realiza o cadastro completo de pacientes e seus prontuários de atendimento, faz o gerenciamento dos psicólogos com seus respectivos números de registro profissional no Conselho Regional de Psicologia (CRP) e linhas de atuação/especialidades, além de organizar toda a agenda de consultas e sessões terapêuticas.

### 1.2 Justificativa para a Banca do TG
Para a apresentação do Trabalho de Graduação (TG), o sistema demonstra na prática a aplicação dos conceitos de Engenharia de Software e Programação Orientada a Objetos, integrando **3 Módulos de Gestão Completos (Criação, Consulta, Edição e Exclusão)** com total segurança das informações e respeito à privacidade do paciente (Lei Geral de Proteção de Dados - LGPD).

---

## 2. Perfis de Usuários do Sistema

| Perfil de Acesso | Descrição da Função | Ações Permitidas no Sistema |
|---|---|---|
| **Recepcionista / Atendente** | Profissional que atua na recepção da clínica e atende os pacientes. | Cadastrar e editar dados de pacientes, agendar, remarcar e cancelar consultas, visualizar a agenda do dia. |
| **Psicólogo(a)** | Profissional de saúde mental responsável pelas sessões clínicas. | Acessar a lista de suas próprias consultas, consultar o histórico do paciente e registrar anotações e evoluções de cada sessão. |
| **Administrador(a) da Clínica** | Responsável pela gerência geral e coordenação da clínica. | Cadastrar e gerenciar psicólogos, configurar horários de atendimento e visualizar relatórios gerais da clínica. |

---

## 3. Requisitos Funcionais (RF)

> **Legenda das Prioridades em Português:**
> * **Essencial (Obrigatório):** Função indispensável para o funcionamento básico do sistema.
> * **Importante (Recomendado):** Função de grande valor que complementa as rotinas diárias da clínica.
> * **Desejável (Opcional):** Recurso complementar para melhoria futura.

---

### 3.1 Módulo 1: Gestão de Pacientes (CRUD 1)

| ID | Requisito Funcional | Descrição Detalhada | Prioridade |
|---|---|---|---|
| **RF01** | Cadastrar Paciente (Criação) | Permite incluir um novo paciente informando: Nome Completo, CPF (número exclusivo), Data de Nascimento, Telefone de Contato, Correio Eletrônico e Queixa Principal. | **Essencial** |
| **RF02** | Consultar Pacientes (Consulta/Leitura) | Exibe a lista de pacientes cadastrados na tela, com ferramenta de busca rápida por Nome ou número de CPF. | **Essencial** |
| **RF03** | Atualizar Paciente (Edição) | Permite alterar e corrigir dados cadastrais, telefone de contato ou endereço de um paciente já registrado. | **Essencial** |
| **RF04** | Inativar/Excluir Paciente (Exclusão) | Permite desativar ou remover o cadastro de um paciente do sistema. | **Essencial** |
| **RF05** | Histórico de Atendimento | Permite registrar e consultar o histórico de observações e queixas do paciente. | **Importante** |

---

### 3.2 Módulo 2: Gestão de Psicólogos / Profissionais (CRUD 2)

| ID | Requisito Funcional | Descrição Detalhada | Prioridade |
|---|---|---|---|
| **RF06** | Cadastrar Psicólogo (Criação) | Permite cadastrar um profissional informando: Nome Completo, Número do CRP (registro profissional obrigatório), Correio Eletrônico, Telefone e Linha de Atuação Teórica (como TCC, Psicanálise, Humanista ou Gestalt-terapia). | **Essencial** |
| **RF07** | Consultar Psicólogos (Consulta/Leitura) | Exibe a lista de todos os psicólogos cadastrados, mostrando seu registro no CRP e sua linha de atuação. | **Essencial** |
| **RF08** | Atualizar Psicólogo (Edição) | Permite atualizar telefones, correio eletrônico e especialidades de atendimento. | **Essencial** |
| **RF09** | Inativar/Excluir Psicólogo (Exclusão) | Desativar psicólogo do quadro de profissionais ativos, impedindo novos agendamentos. | **Essencial** |

---

### 3.3 Módulo 3: Gestão e Agendamento de Sessões (CRUD 3)

| ID | Requisito Funcional | Descrição Detalhada | Prioridade |
| --- | --- | --- | --- |
| **RF10** | Agendar Sessão (Criação) | Criar agendamento vinculando Paciente + Psicólogo Responsável + Data/Hora + Modalidade (Presencial/Remoto) + Notas Prévias. | **Essencial** |
| **RF11** | Consultar Agenda (Consulta/Leitura) | Visualizar agenda de atendimentos com filtros dinâmicos por Psicólogo, por Paciente e por Intervalo de Datas. | **Essencial** |
| **RF12** | Reagendar / Atualizar (Edição) | Alterar data/horário da sessão, modalidade ou adicionar notas de evolução pós-atendimento. | **Essencial** |
| **RF13** | Cancelar / Excluir (Exclusão) | Cancelar ou excluir agendamento, registrando justificativa de cancelamento (ex.: desmarcação pelo paciente ou profissional). | **Essencial** |
| **RF14** | Gerenciar Situação da Sessão | Controlar o ciclo de vida da consulta: Agendada $\rightarrow$ Confirmada $\rightarrow$ Em Atendimento $\rightarrow$ Concluída $\rightarrow$ Cancelada / Falta. | **Importante** |

---

### 4. Requisitos Não Funcionais (RNF) — ISO/IEC 25010 & FURPS+

| ID | Categoria | Requisito Não Funcional | Critério de Aceitação |
| --- | --- | --- | --- |
| **RNF01** | Usabilidade | Interface Intuitiva e Modo Escuro | Interface com design limpo, contrastes acessíveis, navegação responsiva e suporte a tema escuro/claro (*Dark/Light mode*). |
| **RNF02** | Desempenho | Tempo de Resposta | Transações de busca, listagem e persistência em tela devem responder em tempo inferior a 1 segundo. |
| **RNF03** | Segurança & LGPD | Sigilo e Proteção de Dados | Prontuários e dados de saúde categorizados como sensíveis, exigindo sigilo ético e total conformidade com a LGPD. |
| **RNF04** | Confiabilidade | Bloqueio de Duplicidade | O sistema deve impedir conflito de horários (dois pacientes agendados com o mesmo psicólogo no mesmo horário). |
| **RNF05** | Arquitetura & POO | Estruturação em TypeScript | Utilização rigorosa de POO com classes abstratas, herança, polimorfismo e forte desacoplamento entre Interface de Usuário (UI) e Regras de Negócio. |
| **RNF06** | Portabilidade | Compatibilidade Web | Funcionamento integral nos principais navegadores modernos (Google Chrome, Edge, Safari, Firefox). |

---

### 5. Regras de Negócio (RN)

* **RN01 - Unicidade de CPF:** Não é permitido registrar mais de um paciente com o mesmo número de CPF.
* **RN02 - Unicidade e Validação de CRP:** Todo psicólogo cadastrado deve possuir registro único no Conselho Regional de Psicologia.
* **RN03 - Bloqueio de Conflito de Horários:** O sistema deve rejeitar o agendamento de consultas sobrepostas para o mesmo psicólogo no mesmo intervalo de tempo.
* **RN04 - Validação Cronológica:** Não são permitidos novos agendamentos para datas e horários retroativos (anteriores ao momento atual).
* **RN05 - Integridade Relacional:** A inativação de um paciente ou profissional deve alertar e tratar adequadamente as sessões futuras agendadas.
* **RN06 - Sigilo Ético Profissional:** O prontuário e anotações de evolução clínica são de acesso restrito ao psicólogo responsável e profissionais autorizados.

---

### 6. Modelagem de Classes e Engenharia Orientada a Objetos

A arquitetura do código foi projetada utilizando os 4 pilares fundamentais da Orientação a Objetos:

1. **Abstração:** Definição da classe base abstrata `Person` contendo atributos universais (`name`, `id`) e método abstrato `getRole()`.
2. **Herança:** As classes `Patient` (Paciente) e `Doctor/Psychologist` (Psicólogo) herdam de `Person`, estendendo seus comportamentos com atributos específicos (`cpf`, `medicalHistory`, `specialty/crp`).
3. **Polimorfismo / Sobrescrita (*Override*):** Cada subclasse sobrescreve os métodos `getRole()` e `getInfo()` para fornecer a representação textual adequada ao seu contexto de negócio.
4. **Composição e Associação:** A classe `Appointment` associa instâncias de `Patient` e `Doctor`, enquanto a classe `Clinic` atua como agregadora e gerenciadora central dos repositórios.

---

### 7. Matriz de Rastreabilidade das Operações CRUD

| Módulo / Entidade | Criar (*Create*) | Consultar/Listar (*Read*) | Atualizar (*Update*) | Excluir (*Delete*) |
|---|---|---|---|---|
| **CRUD 1: Paciente** (`Patient`) | `addPatient()` | `patients.map()` / Busca | `updatePatient()` | `deletePatient()` |
| **CRUD 2: Psicólogo** (`Doctor`) | `addDoctor()` | `doctors.map()` / Filtro | `updateDoctor()` | `deleteDoctor()` |
| **CRUD 3: Sessão** (`Appointment`) | `scheduleAppointment()` | `appointments.map()` | `updateAppointment()` | `cancelAppointment()` |

---

### 8. Roteiro Estruturado para a Apresentação na Banca de TG

* **Slide 1 — Introdução & Contextualização:** Apresentar o tema da Clínica de Psicologia, a motivação de modernização e a importância do sigilo e organização.
* **Slide 2 — Engenharia de Requisitos:** Destacar a especificação dos Requisitos Funcionais divididos em 3 CRUDs, Requisitos Não Funcionais (Segurança, LGPD, Desempenho) e Regras de Negócio.
* **Slide 3 — Arquitetura de Software e POO:** Explicar o diagrama de classes, destacando a classe abstrata `Person`, herança em `Patient` e `Doctor`, polimorfismo em `getRole()` e associação em `Appointment`.
* **Slide 4 — Demonstração Prática (Ao Vivo):** Executar ao vivo os 3 CRUDs:
  1. Cadastrar e Editar Paciente;
  2. Cadastrar Psicólogo com CRP;
  3. Agendar Consulta vinculando ambos e demonstrando filtros.
* **Slide 5 — Conclusão & Trabalhos Futuros:** Sintetizar as metas atingidas, qualidade do código e sugerir expansões futuras (ex.: confirmação automática via WhatsApp).
