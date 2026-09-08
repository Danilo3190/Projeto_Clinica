import os
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls

def create_conceptual_svg(filepath):
    svg_content = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 720" width="100%" height="100%" style="background-color: #f8fafc; font-family: 'Segoe UI', Arial, sans-serif;">
  <defs>
    <!-- Shadows & Gradients -->
    <filter id="cardShadow" x="-10%" y="-10%" width="125%" height="125%">
      <feDropShadow dx="2" dy="4" stdDeviation="4" flood-color="#0f172a" flood-opacity="0.10" />
    </filter>
    
    <linearGradient id="patientGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#3b82f6" />
      <stop offset="100%" stop-color="#1d4ed8" />
    </linearGradient>

    <linearGradient id="doctorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0d9488" />
      <stop offset="100%" stop-color="#0f766e" />
    </linearGradient>

    <linearGradient id="sessionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8b5cf6" />
      <stop offset="100%" stop-color="#6d28d9" />
    </linearGradient>

    <linearGradient id="historyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f59e0b" />
      <stop offset="100%" stop-color="#d97706" />
    </linearGradient>

    <linearGradient id="relGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="100%" stop-color="#f1f5f9" />
    </linearGradient>
  </defs>

  <!-- Title Banner -->
  <rect x="30" y="25" width="1040" height="70" rx="12" fill="#1e293b" filter="url(#cardShadow)"/>
  <text x="50" y="58" fill="#38bdf8" font-size="20" font-weight="bold">DIAGRAMA CONCEITUAL (MODELO ENTIDADE-RELACIONAMENTO - MER)</text>
  <text x="50" y="80" fill="#94a3b8" font-size="13">Sistema PsicoClin — Gestão de Atendimentos Psicológicos e Prontuários</text>
  <rect x="920" y="42" width="130" height="35" rx="6" fill="#334155" />
  <text x="985" y="64" fill="#f8fafc" font-size="12" font-weight="600" text-anchor="middle">Notação Conceitual</text>

  <!-- Connector Lines -->
  <!-- Patient to Rel: Realiza -->
  <line x1="280" y1="230" x2="420" y2="230" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
  <!-- Rel: Realiza to Sessao -->
  <line x1="520" y1="230" x2="660" y2="230" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>

  <!-- Doctor to Rel: Conduz -->
  <line x1="940" y1="360" x2="840" y2="290" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
  <!-- Rel: Conduz to Sessao -->
  <line x1="790" y1="255" x2="740" y2="240" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>

  <!-- Patient to Rel: Possui -->
  <line x1="170" y1="330" x2="170" y2="440" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
  <!-- Rel: Possui to Historico -->
  <line x1="170" y1="510" x2="170" y2="560" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>

  <!-- Doctor to Rel: Registra -->
  <line x1="840" y1="500" x2="680" y2="550" stroke="#64748b" stroke-width="2.5" stroke-dasharray="6,4" stroke-linecap="round"/>
  <!-- Rel: Registra to Historico -->
  <line x1="580" y1="570" x2="280" y2="610" stroke="#64748b" stroke-width="2.5" stroke-dasharray="6,4" stroke-linecap="round"/>

  <!-- Cardinality Badges -->
  <!-- Patient side of Realiza (1,1) -->
  <rect x="290" y="205" width="46" height="22" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="313" y="220" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle">(1, N)</text>

  <!-- Sessao side of Realiza (1,N) -->
  <rect x="600" y="205" width="46" height="22" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="623" y="220" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle">(1, 1)</text>

  <!-- Doctor side of Conduz (1,N) -->
  <rect x="880" y="325" width="46" height="22" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="903" y="340" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle">(1, N)</text>

  <!-- Sessao side of Conduz (1,1) -->
  <rect x="745" y="260" width="46" height="22" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="768" y="275" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle">(1, 1)</text>

  <!-- Patient side of Possui (1,N) -->
  <rect x="180" y="340" width="46" height="22" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="203" y="355" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle">(1, N)</text>

  <!-- Historico side of Possui (1,1) -->
  <rect x="180" y="525" width="46" height="22" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="203" y="540" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle">(1, 1)</text>


  <!-- ENTIDADE: PACIENTE -->
  <g transform="translate(60, 130)" filter="url(#cardShadow)">
    <rect width="220" height="200" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <path d="M 0,10 Q 0,0 10,0 L 210,0 Q 220,0 220,10 L 220,42 L 0,42 Z" fill="url(#patientGrad)"/>
    <text x="110" y="27" fill="#ffffff" font-size="15" font-weight="bold" text-anchor="middle">PACIENTE</text>
    <text x="15" y="65" font-size="12" fill="#0f172a" font-weight="bold">● id_paciente (PK)</text>
    <text x="15" y="86" font-size="12" fill="#475569">○ nome</text>
    <text x="15" y="107" font-size="12" fill="#475569">○ cpf (único)</text>
    <text x="15" y="128" font-size="12" fill="#475569">○ data_nascimento</text>
    <text x="15" y="149" font-size="12" fill="#475569">○ telefone / email</text>
    <text x="15" y="170" font-size="12" fill="#475569">○ queixa_principal</text>
    <text x="15" y="191" font-size="12" fill="#475569">○ ativo (status)</text>
  </g>

  <!-- RELACIONAMENTO: REALIZA (Paciente x Sessao) -->
  <g transform="translate(420, 195)" filter="url(#cardShadow)">
    <polygon points="50,0 100,35 50,70 0,35" fill="url(#relGrad)" stroke="#3b82f6" stroke-width="2"/>
    <text x="50" y="32" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle">AGENDA /</text>
    <text x="50" y="47" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle">REALIZA</text>
  </g>

  <!-- ENTIDADE: SESSAO_CONSULTA -->
  <g transform="translate(660, 130)" filter="url(#cardShadow)">
    <rect width="230" height="215" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <path d="M 0,10 Q 0,0 10,0 L 220,0 Q 230,0 230,10 L 230,42 L 0,42 Z" fill="url(#sessionGrad)"/>
    <text x="115" y="27" fill="#ffffff" font-size="15" font-weight="bold" text-anchor="middle">SESSAO_CONSULTA</text>
    <text x="15" y="65" font-size="12" fill="#0f172a" font-weight="bold">● id_sessao (PK)</text>
    <text x="15" y="86" font-size="12" fill="#475569">○ data_hora</text>
    <text x="15" y="107" font-size="12" fill="#475569">○ modalidade (Pres/Rem)</text>
    <text x="15" y="128" font-size="12" fill="#475569">○ status (Agendada/Concl...)</text>
    <text x="15" y="149" font-size="12" fill="#475569">○ notas_iniciais</text>
    <text x="15" y="170" font-size="12" fill="#475569">○ notas_evolucao</text>
    <text x="15" y="191" font-size="12" fill="#475569">○ motivo_cancelamento</text>
  </g>

  <!-- RELACIONAMENTO: CONDUZ (Psicologo x Sessao) -->
  <g transform="translate(770, 240)" filter="url(#cardShadow)">
    <polygon points="45,0 90,30 45,60 0,30" fill="url(#relGrad)" stroke="#0d9488" stroke-width="2"/>
    <text x="45" y="34" font-size="11" font-weight="bold" fill="#0f766e" text-anchor="middle">CONDUZ</text>
  </g>

  <!-- ENTIDADE: PSICOLOGO -->
  <g transform="translate(840, 360)" filter="url(#cardShadow)">
    <rect width="220" height="195" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <path d="M 0,10 Q 0,0 10,0 L 210,0 Q 220,0 220,10 L 220,42 L 0,42 Z" fill="url(#doctorGrad)"/>
    <text x="110" y="27" fill="#ffffff" font-size="15" font-weight="bold" text-anchor="middle">PSICOLOGO</text>
    <text x="15" y="65" font-size="12" fill="#0f172a" font-weight="bold">● id_psicologo (PK)</text>
    <text x="15" y="86" font-size="12" fill="#475569">○ nome</text>
    <text x="15" y="107" font-size="12" fill="#475569">○ crp (registro único)</text>
    <text x="15" y="128" font-size="12" fill="#475569">○ email / telefone</text>
    <text x="15" y="149" font-size="12" fill="#475569">○ abordagem_teorica</text>
    <text x="15" y="170" font-size="12" fill="#475569">○ ativo (status)</text>
  </g>

  <!-- RELACIONAMENTO: POSSUI (Paciente x Prontuario) -->
  <g transform="translate(125, 440)" filter="url(#cardShadow)">
    <polygon points="45,0 90,32 45,64 0,32" fill="url(#relGrad)" stroke="#f59e0b" stroke-width="2"/>
    <text x="45" y="36" font-size="11" font-weight="bold" fill="#b45309" text-anchor="middle">POSSUI</text>
  </g>

  <!-- RELACIONAMENTO: REGISTRA (Psicologo x Historico) -->
  <g transform="translate(580, 545)" filter="url(#cardShadow)">
    <polygon points="50,0 100,30 50,60 0,30" fill="url(#relGrad)" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
    <text x="50" y="34" font-size="11" font-weight="bold" fill="#475569" text-anchor="middle">REGISTRA</text>
  </g>

  <!-- ENTIDADE: HISTORICO_PRONTUARIO -->
  <g transform="translate(60, 560)" filter="url(#cardShadow)">
    <rect width="220" height="135" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <path d="M 0,10 Q 0,0 10,0 L 210,0 Q 220,0 220,10 L 220,38 L 0,38 Z" fill="url(#historyGrad)"/>
    <text x="110" y="24" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">PRONTUARIO / EVOLUCAO</text>
    <text x="15" y="60" font-size="12" fill="#0f172a" font-weight="bold">● id_historico (PK)</text>
    <text x="15" y="81" font-size="12" fill="#475569">○ data_registro</text>
    <text x="15" y="102" font-size="12" fill="#475569">○ anotacao_evolucao</text>
    <text x="15" y="123" font-size="12" fill="#475569">○ tipo_registro</text>
  </g>

  <!-- Legend Box -->
  <g transform="translate(420, 630)">
    <rect width="640" height="65" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1" filter="url(#cardShadow)"/>
    <text x="20" y="24" font-size="12" font-weight="bold" fill="#334155">LEGENDA DO MODELO:</text>
    <circle cx="25" cy="45" r="5" fill="#1e293b"/>
    <text x="35" y="49" font-size="11" fill="#475569">Identificador Principal (PK)</text>
    <circle cx="200" cy="45" r="4" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
    <text x="210" y="49" font-size="11" fill="#475569">Atributo Descritivo</text>
    <polygon points="340,40 348,45 340,50 332,45" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/>
    <text x="355" y="49" font-size="11" fill="#475569">Relacionamento</text>
    <text x="475" y="49" font-size="11" font-weight="bold" fill="#0f766e">(1,1) / (1,N) Cardinalidade Min/Max</text>
  </g>

</svg>'''
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(svg_content)
    print(f"Diagrama conceitual salvo em {filepath}")

def create_logical_svg(filepath):
    svg_content = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1150 780" width="100%" height="100%" style="background-color: #f8fafc; font-family: 'Segoe UI', Arial, sans-serif;">
  <defs>
    <filter id="cardShadowLog" x="-10%" y="-10%" width="125%" height="125%">
      <feDropShadow dx="2" dy="4" stdDeviation="4" flood-color="#0f172a" flood-opacity="0.10" />
    </filter>
  </defs>

  <!-- Title Banner -->
  <rect x="30" y="25" width="1090" height="70" rx="12" fill="#0f172a" filter="url(#cardShadowLog)"/>
  <text x="50" y="58" fill="#38bdf8" font-size="20" font-weight="bold">DIAGRAMA LÓGICO DE DADOS (MODELO RELACIONAL)</text>
  <text x="50" y="80" fill="#94a3b8" font-size="13">Esquema Relacional com Chaves Primárias (PK), Estrangeiras (FK), Tipos de Dados e Restrições</text>
  <rect x="970" y="42" width="130" height="35" rx="6" fill="#1e293b" />
  <text x="1035" y="64" fill="#38bdf8" font-size="12" font-weight="600" text-anchor="middle">Modelo Físico/Lógico</text>

  <!-- CONNECTOR RELATIONSHIPS (Foreign Keys) -->
  
  <!-- TB_PACIENTE (id_paciente) to TB_SESSAO (id_paciente) -->
  <path d="M 320, 200 L 420, 200 L 420, 260 L 470, 260" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="325" cy="200" r="4" fill="#2563eb"/>
  <polyline points="460,253 470,260 460,267" fill="none" stroke="#2563eb" stroke-width="2.5"/>

  <!-- TB_PSICOLOGO (id_psicologo) to TB_SESSAO (id_psicologo) -->
  <path d="M 830, 200 L 750, 200 L 750, 290 L 730, 290" fill="none" stroke="#0d9488" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="825" cy="200" r="4" fill="#0d9488"/>
  <polyline points="740,283 730,290 740,297" fill="none" stroke="#0d9488" stroke-width="2.5"/>

  <!-- TB_PACIENTE (id_paciente) to TB_PRONTUARIO (id_paciente) -->
  <path d="M 180, 420 L 180, 520" fill="none" stroke="#d97706" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="180" cy="425" r="4" fill="#d97706"/>
  <polyline points="173,510 180,520 187,510" fill="none" stroke="#d97706" stroke-width="2.5"/>

  <!-- TB_SESSAO (id_sessao) to TB_PRONTUARIO (id_sessao) -->
  <path d="M 520, 480 L 520, 600 L 340, 600" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-dasharray="5,4" stroke-linecap="round"/>
  <circle cx="520" cy="485" r="3.5" fill="#8b5cf6"/>
  <polyline points="350,594 340,600 350,606" fill="none" stroke="#8b5cf6" stroke-width="2"/>


  <!-- TABLE: TB_PACIENTE -->
  <g transform="translate(40, 130)" filter="url(#cardShadowLog)">
    <!-- Header -->
    <rect width="280" height="290" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <path d="M 0,8 Q 0,0 8,0 L 272,0 Q 280,0 280,8 L 280,40 L 0,40 Z" fill="#1e40af"/>
    <text x="14" y="25" fill="#ffffff" font-size="14" font-weight="bold">TB_PACIENTE</text>
    <text x="265" y="25" fill="#93c5fd" font-size="11" text-anchor="end">[Tabela]</text>

    <!-- Columns Header -->
    <rect x="0" y="40" width="280" height="24" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.5"/>
    <text x="12" y="56" font-size="11" font-weight="bold" fill="#64748b">COLUNA</text>
    <text x="170" y="56" font-size="11" font-weight="bold" fill="#64748b">TIPO &amp; REGRA</text>

    <!-- Rows -->
    <text x="12" y="82" font-size="11" font-weight="bold" fill="#0f172a">🔑 id_paciente</text>
    <text x="170" y="82" font-size="11" fill="#2563eb" font-weight="600">VARCHAR(36) PK</text>

    <line x1="0" y1="92" x2="280" y2="92" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="108" font-size="11" fill="#1e293b">nome</text>
    <text x="170" y="108" font-size="11" fill="#475569">VARCHAR(120) NN</text>

    <line x1="0" y1="118" x2="280" y2="118" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="134" font-size="11" font-weight="bold" fill="#0f172a">★ cpf</text>
    <text x="170" y="134" font-size="11" fill="#059669">VARCHAR(14) UQ, NN</text>

    <line x1="0" y1="144" x2="280" y2="144" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="160" font-size="11" fill="#1e293b">data_nascimento</text>
    <text x="170" y="160" font-size="11" fill="#475569">DATE NOT NULL</text>

    <line x1="0" y1="170" x2="280" y2="170" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="186" font-size="11" fill="#1e293b">email</text>
    <text x="170" y="186" font-size="11" fill="#475569">VARCHAR(100) NN</text>

    <line x1="0" y1="196" x2="280" y2="196" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="212" font-size="11" fill="#1e293b">telefone</text>
    <text x="170" y="212" font-size="11" fill="#475569">VARCHAR(20) NN</text>

    <line x1="0" y1="222" x2="280" y2="222" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="238" font-size="11" fill="#1e293b">queixa_principal</text>
    <text x="170" y="238" font-size="11" fill="#475569">TEXT</text>

    <line x1="0" y1="248" x2="280" y2="248" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="264" font-size="11" fill="#1e293b">ativo</text>
    <text x="170" y="264" font-size="11" fill="#475569">BOOLEAN DEFAULT 1</text>
  </g>


  <!-- TABLE: TB_SESSAO -->
  <g transform="translate(470, 130)" filter="url(#cardShadowLog)">
    <!-- Header -->
    <rect width="260" height="350" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <path d="M 0,8 Q 0,0 8,0 L 252,0 Q 260,0 260,8 L 260,40 L 0,40 Z" fill="#6b21a8"/>
    <text x="14" y="25" fill="#ffffff" font-size="14" font-weight="bold">TB_SESSAO</text>
    <text x="245" y="25" fill="#d8b4fe" font-size="11" text-anchor="end">[Tabela]</text>

    <!-- Columns Header -->
    <rect x="0" y="40" width="260" height="24" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.5"/>
    <text x="12" y="56" font-size="11" font-weight="bold" fill="#64748b">COLUNA</text>
    <text x="150" y="56" font-size="11" font-weight="bold" fill="#64748b">TIPO &amp; REGRA</text>

    <!-- Rows -->
    <text x="12" y="82" font-size="11" font-weight="bold" fill="#0f172a">🔑 id_sessao</text>
    <text x="150" y="82" font-size="11" fill="#2563eb" font-weight="600">VARCHAR(36) PK</text>

    <line x1="0" y1="92" x2="260" y2="92" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="108" font-size="11" font-weight="bold" fill="#1d4ed8">🔗 id_paciente</text>
    <text x="150" y="108" font-size="11" fill="#1d4ed8" font-weight="bold">VARCHAR(36) FK</text>

    <line x1="0" y1="118" x2="260" y2="118" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="134" font-size="11" font-weight="bold" fill="#0f766e">🔗 id_psicologo</text>
    <text x="150" y="134" font-size="11" fill="#0f766e" font-weight="bold">VARCHAR(36) FK</text>

    <line x1="0" y1="144" x2="260" y2="144" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="160" font-size="11" fill="#1e293b">data_hora</text>
    <text x="150" y="160" font-size="11" fill="#475569">DATETIME NOT NULL</text>

    <line x1="0" y1="170" x2="260" y2="170" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="186" font-size="11" fill="#1e293b">modalidade</text>
    <text x="150" y="186" font-size="11" fill="#475569">ENUM(Pres, Rem)</text>

    <line x1="0" y1="196" x2="260" y2="196" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="212" font-size="11" fill="#1e293b">status</text>
    <text x="150" y="212" font-size="11" fill="#475569">ENUM(Agend, Concl)</text>

    <line x1="0" y1="222" x2="260" y2="222" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="238" font-size="11" fill="#1e293b">notas_iniciais</text>
    <text x="150" y="238" font-size="11" fill="#475569">TEXT</text>

    <line x1="0" y1="248" x2="260" y2="248" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="264" font-size="11" fill="#1e293b">notas_evolucao</text>
    <text x="150" y="264" font-size="11" fill="#475569">TEXT</text>

    <line x1="0" y1="274" x2="260" y2="274" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="290" font-size="11" fill="#1e293b">motivo_cancelamento</text>
    <text x="150" y="290" font-size="11" fill="#475569">VARCHAR(255)</text>

    <line x1="0" y1="300" x2="260" y2="300" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="316" font-size="11" fill="#1e293b">criado_em</text>
    <text x="150" y="316" font-size="11" fill="#475569">TIMESTAMP NOW</text>
  </g>


  <!-- TABLE: TB_PSICOLOGO -->
  <g transform="translate(830, 130)" filter="url(#cardShadowLog)">
    <!-- Header -->
    <rect width="280" height="270" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <path d="M 0,8 Q 0,0 8,0 L 272,0 Q 280,0 280,8 L 280,40 L 0,40 Z" fill="#0f766e"/>
    <text x="14" y="25" fill="#ffffff" font-size="14" font-weight="bold">TB_PSICOLOGO</text>
    <text x="265" y="25" fill="#99f6e4" font-size="11" text-anchor="end">[Tabela]</text>

    <!-- Columns Header -->
    <rect x="0" y="40" width="280" height="24" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.5"/>
    <text x="12" y="56" font-size="11" font-weight="bold" fill="#64748b">COLUNA</text>
    <text x="170" y="56" font-size="11" font-weight="bold" fill="#64748b">TIPO &amp; REGRA</text>

    <!-- Rows -->
    <text x="12" y="82" font-size="11" font-weight="bold" fill="#0f172a">🔑 id_psicologo</text>
    <text x="170" y="82" font-size="11" fill="#2563eb" font-weight="600">VARCHAR(36) PK</text>

    <line x1="0" y1="92" x2="280" y2="92" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="108" font-size="11" fill="#1e293b">nome</text>
    <text x="170" y="108" font-size="11" fill="#475569">VARCHAR(120) NN</text>

    <line x1="0" y1="118" x2="280" y2="118" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="134" font-size="11" font-weight="bold" fill="#0f172a">★ crp</text>
    <text x="170" y="134" font-size="11" fill="#059669">VARCHAR(20) UQ, NN</text>

    <line x1="0" y1="144" x2="280" y2="144" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="160" font-size="11" fill="#1e293b">email</text>
    <text x="170" y="160" font-size="11" fill="#475569">VARCHAR(100) NN</text>

    <line x1="0" y1="170" x2="280" y2="170" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="186" font-size="11" fill="#1e293b">telefone</text>
    <text x="170" y="186" font-size="11" fill="#475569">VARCHAR(20) NN</text>

    <line x1="0" y1="196" x2="280" y2="196" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="212" font-size="11" fill="#1e293b">abordagem</text>
    <text x="170" y="212" font-size="11" fill="#475569">ENUM(TCC, Psican...)</text>

    <line x1="0" y1="222" x2="280" y2="222" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="238" font-size="11" fill="#1e293b">ativo</text>
    <text x="170" y="238" font-size="11" fill="#475569">BOOLEAN DEFAULT 1</text>
  </g>


  <!-- TABLE: TB_PRONTUARIO_HISTORICO -->
  <g transform="translate(40, 520)" filter="url(#cardShadowLog)">
    <!-- Header -->
    <rect width="300" height="210" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <path d="M 0,8 Q 0,0 8,0 L 292,0 Q 300,0 300,8 L 300,40 L 0,40 Z" fill="#b45309"/>
    <text x="14" y="25" fill="#ffffff" font-size="13" font-weight="bold">TB_PRONTUARIO_HISTORICO</text>
    <text x="285" y="25" fill="#fde68a" font-size="11" text-anchor="end">[Tabela]</text>

    <!-- Columns Header -->
    <rect x="0" y="40" width="300" height="24" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.5"/>
    <text x="12" y="56" font-size="11" font-weight="bold" fill="#64748b">COLUNA</text>
    <text x="180" y="56" font-size="11" font-weight="bold" fill="#64748b">TIPO &amp; REGRA</text>

    <!-- Rows -->
    <text x="12" y="82" font-size="11" font-weight="bold" fill="#0f172a">🔑 id_historico</text>
    <text x="180" y="82" font-size="11" fill="#2563eb" font-weight="600">VARCHAR(36) PK</text>

    <line x1="0" y1="92" x2="300" y2="92" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="108" font-size="11" font-weight="bold" fill="#1d4ed8">🔗 id_paciente</text>
    <text x="180" y="108" font-size="11" fill="#1d4ed8" font-weight="bold">VARCHAR(36) FK</text>

    <line x1="0" y1="118" x2="300" y2="118" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="134" font-size="11" fill="#6b21a8">🔗 id_sessao</text>
    <text x="180" y="134" font-size="11" fill="#6b21a8">VARCHAR(36) FK (opt)</text>

    <line x1="0" y1="144" x2="300" y2="144" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="160" font-size="11" fill="#1e293b">data_registro</text>
    <text x="180" y="160" font-size="11" fill="#475569">DATETIME NOT NULL</text>

    <line x1="0" y1="170" x2="300" y2="170" stroke="#f1f5f9" stroke-width="1"/>
    <text x="12" y="186" font-size="11" fill="#1e293b">anotacao_clinica</text>
    <text x="180" y="186" font-size="11" fill="#475569">TEXT NOT NULL</text>
  </g>

  <!-- Relational Integrity / FK Legend -->
  <g transform="translate(470, 520)">
    <rect width="640" height="210" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" filter="url(#cardShadowLog)"/>
    <rect x="0" y="0" width="640" height="35" rx="8" fill="#334155"/>
    <text x="20" y="23" font-size="13" font-weight="bold" fill="#f8fafc">RESTRIÇÕES DE INTEGRIDADE E REGRAS RELACIONAIS</text>

    <text x="20" y="62" font-size="12" font-weight="bold" fill="#1e293b">1. Integridade Referencial:</text>
    <text x="35" y="82" font-size="11.5" fill="#475569">• FK_SESSAO_PACIENTE: TB_SESSAO (id_paciente) → TB_PACIENTE (id_paciente) [ON DELETE RESTRICT]</text>
    <text x="35" y="100" font-size="11.5" fill="#475569">• FK_SESSAO_PSICOLOGO: TB_SESSAO (id_psicologo) → TB_PSICOLOGO (id_psicologo) [ON DELETE RESTRICT]</text>
    <text x="35" y="118" font-size="11.5" fill="#475569">• FK_HIST_PACIENTE: TB_PRONTUARIO (id_paciente) → TB_PACIENTE (id_paciente) [ON DELETE CASCADE/RESTRICT]</text>

    <text x="20" y="145" font-size="12" font-weight="bold" fill="#1e293b">2. Índices e Chaves Únicas (Constraints):</text>
    <text x="35" y="165" font-size="11.5" fill="#047857">• UQ_PACIENTE_CPF (cpf) e UQ_PSICOLOGO_CRP (crp) — Garantem unicidade cadastral.</text>
    <text x="35" y="185" font-size="11.5" fill="#047857">• IDX_CONFLITO_HORARIO (id_psicologo, data_hora) — Impede duplicidade de agendamento no mesmo horário.</text>
  </g>

</svg>'''
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(svg_content)
    print(f"Diagrama lógico salvo em {filepath}")

def create_word_document(filepath):
    doc = Document()

    for section in doc.sections:
        section.top_margin = Inches(1)
        section.bottom_margin = Inches(1)
        section.left_margin = Inches(1)
        section.right_margin = Inches(1)

    title = doc.add_paragraph()
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run_title = title.add_run("SISTEMA PSICOCLIN — GESTÃO DE CLÍNICA DE PSICOLOGIA")
    run_title.font.name = "Arial"
    run_title.font.size = Pt(18)
    run_title.font.bold = True
    run_title.font.color.rgb = RGBColor(30, 64, 175)

    sub = doc.add_paragraph()
    sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run_sub = sub.add_run("Documentação Técnica: Contexto do Sistema, Principais Regras de Negócio e Modelagem de Dados")
    run_sub.font.name = "Arial"
    run_sub.font.size = Pt(11)
    run_sub.font.italic = True
    run_sub.font.color.rgb = RGBColor(100, 116, 139)

    doc.add_paragraph()

    h1 = doc.add_heading(level=1)
    r1 = h1.add_run("1. Descrição do Contexto do Sistema")
    r1.font.name = "Arial"
    r1.font.bold = True
    r1.font.color.rgb = RGBColor(15, 23, 42)

    p_ctx = doc.add_paragraph()
    p_ctx.paragraph_format.line_spacing = 1.15
    p_ctx.paragraph_format.space_after = Pt(8)
    r_ctx = p_ctx.add_run(
        "O PsicoClin é um sistema computacional desenvolvido para modernizar, organizar e centralizar "
        "o atendimento clínico e a gestão de consultas em clínicas de psicologia. "
        "O software proporciona o controle integrado de prontuários eletrônicos, gestão de profissionais de saúde mental "
        "com registro profissional no Conselho Regional de Psicologia (CRP), agendamento inteligente de sessões "
        "e controle rigoroso de privacidade e sigilo ético, em plena conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018)."
    )
    r_ctx.font.name = "Arial"
    r_ctx.font.size = Pt(10.5)

    p_mod = doc.add_paragraph()
    p_mod.paragraph_format.line_spacing = 1.15
    p_mod.paragraph_format.space_after = Pt(8)
    r_mod = p_mod.add_run("O sistema está estruturado em 3 módulos funcionais integrados:")
    r_mod.font.name = "Arial"
    r_mod.font.size = Pt(10.5)
    r_mod.font.bold = True

    modules = [
        ("Módulo 1 - Gestão de Pacientes: ", "Cadastro completo de pacientes com CPF único, dados de contato, data de nascimento, queixa principal e histórico de prontuário com evolução contínua."),
        ("Módulo 2 - Gestão de Psicólogos: ", "Registro do corpo clínico com validação do número no CRP, especialidades e linha de atuação teórica (TCC, Psicanálise, Humanista, Gestalt-terapia)."),
        ("Módulo 3 - Gestão e Agendamento de Sessões: ", "Agendamento vinculando Paciente e Psicólogo, escolha de modalidade (Presencial ou Remoto), controle do ciclo de vida da consulta (Agendada, Confirmada, Em Atendimento, Concluída, Cancelada) e inserção de notas de evolução clínica.")
    ]

    for title_mod, desc_mod in modules:
        p_item = doc.add_paragraph(style='List Bullet')
        p_item.paragraph_format.space_after = Pt(4)
        rt = p_item.add_run(title_mod)
        rt.font.name = "Arial"
        rt.font.size = Pt(10)
        rt.font.bold = True
        rd = p_item.add_run(desc_mod)
        rd.font.name = "Arial"
        rd.font.size = Pt(10)

    h2 = doc.add_heading(level=1)
    r2 = h2.add_run("2. Principais Regras de Negócio (RN)")
    r2.font.name = "Arial"
    r2.font.bold = True
    r2.font.color.rgb = RGBColor(15, 23, 42)

    table_rn = doc.add_table(rows=1, cols=3)
    table_rn.alignment = WD_TABLE_ALIGNMENT.CENTER
    table_rn.autofit = False

    hdr_cells = table_rn.rows[0].cells
    hdr_titles = ["Código", "Regra de Negócio", "Descrição e Impacto Operacional"]
    col_widths = [Inches(0.9), Inches(2.3), Inches(3.3)]
    
    for i, cell in enumerate(hdr_cells):
        cell.text = hdr_titles[i]
        cell.paragraphs[0].runs[0].font.bold = True
        cell.paragraphs[0].runs[0].font.name = "Arial"
        cell.paragraphs[0].runs[0].font.size = Pt(10)
        cell.paragraphs[0].runs[0].font.color.rgb = RGBColor(255, 255, 255)
        cell.width = col_widths[i]
        shading = parse_xml(r'<w:shd {} w:fill="1E293B"/>'.format(nsdecls('w')))
        cell._tc.get_or_add_tcPr().append(shading)

    regras = [
        ("RN01", "Unicidade do CPF do Paciente", "Não é permitido registrar mais de um paciente com o mesmo número de CPF. O sistema valida o formato e a unicidade cadastral."),
        ("RN02", "Validação e Unicidade de CRP", "Todo psicólogo deve possuir número de registro profissional ativo e exclusivo no Conselho Regional de Psicologia."),
        ("RN03", "Bloqueio de Conflito de Horários", "O sistema impede agendamentos simultâneos ou sobrepostos para o mesmo psicólogo no mesmo intervalo de data e hora."),
        ("RN04", "Validação Temporal de Agendamento", "Não são permitidos agendamentos para datas e horários retroativos (anteriores ao momento atual)."),
        ("RN05", "Ciclo de Vida da Consulta", "A sessão transita ordenadamente: Agendada -> Confirmada -> Em Atendimento -> Concluída / Cancelada. Cancelamentos exigem justificativa formal."),
        ("RN06", "Sigilo e Evolução de Prontuário", "Ao concluir uma sessão, as anotações clínicas são registradas permanentemente no prontuário do paciente com timestamp e identificação do profissional."),
        ("RN07", "Integridade Relacional de Registros", "A inativação de pacientes ou psicólogos preserva integralmente o histórico de atendimentos e bloqueia novas marcações futuras.")
    ]

    for cod, nome_r, desc_r in regras:
        row_cells = table_rn.add_row().cells
        for i, w in enumerate(col_widths):
            row_cells[i].width = w

        row_cells[0].text = cod
        row_cells[0].paragraphs[0].runs[0].font.bold = True
        row_cells[0].paragraphs[0].runs[0].font.name = "Arial"
        row_cells[0].paragraphs[0].runs[0].font.size = Pt(9.5)
        
        row_cells[1].text = nome_r
        row_cells[1].paragraphs[0].runs[0].font.bold = True
        row_cells[1].paragraphs[0].runs[0].font.name = "Arial"
        row_cells[1].paragraphs[0].runs[0].font.size = Pt(9.5)

        row_cells[2].text = desc_r
        row_cells[2].paragraphs[0].runs[0].font.name = "Arial"
        row_cells[2].paragraphs[0].runs[0].font.size = Pt(9.5)

        shading = parse_xml(r'<w:shd {} w:fill="F8FAFC"/>'.format(nsdecls('w')))
        for cell in row_cells:
            cell._tc.get_or_add_tcPr().append(shading)

    doc.add_paragraph()

    h3 = doc.add_heading(level=1)
    r3 = h3.add_run("3. Modelagem de Dados e Diagramas Entregues")
    r3.font.name = "Arial"
    r3.font.bold = True
    r3.font.color.rgb = RGBColor(15, 23, 42)

    p_d = doc.add_paragraph()
    p_d.paragraph_format.line_spacing = 1.15
    r_d = p_d.add_run(
        "Os diagramas foram produzidos em formato digital vetorial (SVG) com máxima nitidez e legibilidade "
        "para apresentação em banca e documentação técnica:\n\n"
        "1. diagrama_conceitual.svg: Modelo Entidade-Relacionamento Conceitual (MER), evidenciando as entidades centrais (PACIENTE, PSICOLOGO, SESSAO_CONSULTA, HISTORICO_PRONTUARIO), seus atributos e relacionamentos.\n\n"
        "2. diagrama_logico.svg: Modelo Relacional Lógico com esquema de tabelas, tipos de dados SQL, chaves primárias (PK), chaves estrangeiras (FK) e restrições de integridade referencial."
    )
    r_d.font.name = "Arial"
    r_d.font.size = Pt(10)

    doc.save(filepath)
    print(f"Documento Word salvo com sucesso em {filepath}")

if __name__ == "__main__":
    base_path = r"C:\Users\ysipi\OneDrive\Documentos\Projeto_Clinica\meu-projeto-clinica"
    svg_conceitual_path = os.path.join(base_path, "diagrama_conceitual.svg")
    svg_logico_path = os.path.join(base_path, "diagrama_logico.svg")
    docx_path = os.path.join(base_path, "Descricao_Contexto_e_Regras_Negocio_Clinica.docx")

    create_conceptual_svg(svg_conceitual_path)
    create_logical_svg(svg_logico_path)
    create_word_document(docx_path)
