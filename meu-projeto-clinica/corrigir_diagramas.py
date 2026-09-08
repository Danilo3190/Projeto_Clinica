import os
import shutil

def generate_fixed_conceptual_svg(filepath):
    svg_content = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1220 750" width="100%" height="100%" style="background-color: #f8fafc; font-family: 'Segoe UI', Arial, sans-serif;">
  <defs>
    <!-- Soft Shadows -->
    <filter id="softShadow" x="-10%" y="-10%" width="125%" height="125%">
      <feDropShadow dx="2" dy="5" stdDeviation="5" flood-color="#0f172a" flood-opacity="0.08" />
    </filter>
    
    <!-- Gradients for Entity Headers -->
    <linearGradient id="gradPatient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2563eb" />
      <stop offset="100%" stop-color="#1d4ed8" />
    </linearGradient>

    <linearGradient id="gradSession" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7c3aed" />
      <stop offset="100%" stop-color="#6d28d9" />
    </linearGradient>

    <linearGradient id="gradDoctor" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0d9488" />
      <stop offset="100%" stop-color="#0f766e" />
    </linearGradient>

    <linearGradient id="gradHistory" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#d97706" />
      <stop offset="100%" stop-color="#b45309" />
    </linearGradient>
  </defs>

  <!-- Title Header Banner -->
  <rect x="40" y="25" width="1140" height="72" rx="12" fill="#0f172a" filter="url(#softShadow)"/>
  <text x="65" y="58" fill="#38bdf8" font-size="20" font-weight="bold" letter-spacing="0.5">DIAGRAMA CONCEITUAL (MODELO ENTIDADE-RELACIONAMENTO - MER)</text>
  <text x="65" y="80" fill="#94a3b8" font-size="13">Sistema PsicoClin — Gestão de Atendimentos Clínicos, Psicólogos e Prontuários</text>
  <rect x="1010" y="42" width="150" height="36" rx="6" fill="#1e293b" />
  <text x="1085" y="65" fill="#38bdf8" font-size="12" font-weight="600" text-anchor="middle">Notação Conceitual</text>

  <!-- ======================================================== -->
  <!-- RELATIONSHIP LINES -->
  <!-- ======================================================== -->

  <!-- 1. PACIENTE <-> REALIZA <-> SESSAO_CONSULTA -->
  <line x1="280" y1="245" x2="345" y2="245" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="455" y1="245" x2="520" y2="245" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>

  <!-- 2. SESSAO_CONSULTA <-> CONDUZ <-> PSICOLOGO -->
  <line x1="770" y1="245" x2="810" y2="245" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="900" y1="245" x2="940" y2="245" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>

  <!-- 3. PACIENTE <-> POSSUI <-> PRONTUARIO (Vertical Straight) -->
  <line x1="160" y1="350" x2="160" y2="395" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="160" y1="465" x2="160" y2="510" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>

  <!-- 4. SESSAO_CONSULTA <-> GERA <-> PRONTUARIO (Clear Orthogonal Path) -->
  <path d="M 645, 365 L 645, 575 L 485, 575" fill="none" stroke="#64748b" stroke-width="2.2" stroke-dasharray="6,4" stroke-linecap="round"/>
  <line x1="395" y1="575" x2="280" y2="575" stroke="#64748b" stroke-width="2.2" stroke-dasharray="6,4" stroke-linecap="round"/>


  <!-- ======================================================== -->
  <!-- CARDINALITY BADGES -->
  <!-- ======================================================== -->

  <!-- Paciente side of Realiza -->
  <rect x="290" y="215" width="46" height="22" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="313" y="230" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">(1, N)</text>

  <!-- Sessao side of Realiza -->
  <rect x="465" y="215" width="46" height="22" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="488" y="230" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">(1, 1)</text>

  <!-- Sessao side of Conduz -->
  <rect x="772" y="215" width="46" height="22" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="795" y="230" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">(1, 1)</text>

  <!-- Psicologo side of Conduz -->
  <rect x="892" y="215" width="46" height="22" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="915" y="230" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">(1, N)</text>

  <!-- Paciente side of Possui -->
  <rect x="175" y="360" width="46" height="22" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="198" y="375" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">(1, N)</text>

  <!-- Prontuario side of Possui -->
  <rect x="175" y="475" width="46" height="22" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="198" y="490" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">(1, 1)</text>

  <!-- Sessao side of Gera -->
  <rect x="655" y="380" width="46" height="22" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="678" y="395" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">(0, 1)</text>

  <!-- Prontuario side of Gera -->
  <rect x="290" y="550" width="46" height="22" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="313" y="565" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">(1, 1)</text>


  <!-- ======================================================== -->
  <!-- RELATIONSHIP DIAMONDS -->
  <!-- ======================================================== -->

  <!-- Rel 1: REALIZA / AGENDA (Paciente x Sessao) -->
  <g transform="translate(400, 245)" filter="url(#softShadow)">
    <polygon points="0,-32 55,0 0,32 -55,0" fill="#ffffff" stroke="#2563eb" stroke-width="2.2"/>
    <text x="0" y="-4" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle">AGENDA /</text>
    <text x="0" y="12" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle">REALIZA</text>
  </g>

  <!-- Rel 2: CONDUZ (Sessao x Psicologo) -->
  <g transform="translate(855, 245)" filter="url(#softShadow)">
    <polygon points="0,-30 45,0 0,30 -45,0" fill="#ffffff" stroke="#0d9488" stroke-width="2.2"/>
    <text x="0" y="4" font-size="11.5" font-weight="bold" fill="#0f766e" text-anchor="middle">CONDUZ</text>
  </g>

  <!-- Rel 3: POSSUI (Paciente x Prontuario) -->
  <g transform="translate(160, 430)" filter="url(#softShadow)">
    <polygon points="0,-30 45,0 0,30 -45,0" fill="#ffffff" stroke="#d97706" stroke-width="2.2"/>
    <text x="0" y="4" font-size="11.5" font-weight="bold" fill="#b45309" text-anchor="middle">POSSUI</text>
  </g>

  <!-- Rel 4: GERA (Sessao x Prontuario) -->
  <g transform="translate(440, 575)" filter="url(#softShadow)">
    <polygon points="0,-28 45,0 0,28 -45,0" fill="#ffffff" stroke="#64748b" stroke-width="2" stroke-dasharray="4,2"/>
    <text x="0" y="4" font-size="11" font-weight="bold" fill="#475569" text-anchor="middle">GERA</text>
  </g>


  <!-- ======================================================== -->
  <!-- ENTITY CARDS -->
  <!-- ======================================================== -->

  <!-- ENTIDADE 1: PACIENTE -->
  <g transform="translate(40, 140)" filter="url(#softShadow)">
    <rect width="240" height="210" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <path d="M 0,10 Q 0,0 10,0 L 230,0 Q 240,0 240,10 L 240,42 L 0,42 Z" fill="url(#gradPatient)"/>
    <text x="120" y="27" fill="#ffffff" font-size="14.5" font-weight="bold" text-anchor="middle" letter-spacing="0.5">PACIENTE</text>
    
    <text x="16" y="66" font-size="12" fill="#0f172a" font-weight="bold">● id_paciente (PK)</text>
    <text x="16" y="88" font-size="12" fill="#334155">○ nome</text>
    <text x="16" y="110" font-size="12" fill="#334155">○ cpf (único)</text>
    <text x="16" y="132" font-size="12" fill="#334155">○ data_nascimento</text>
    <text x="16" y="154" font-size="12" fill="#334155">○ telefone / email</text>
    <text x="16" y="176" font-size="12" fill="#334155">○ queixa_principal</text>
    <text x="16" y="198" font-size="12" fill="#334155">○ ativo (status)</text>
  </g>

  <!-- ENTIDADE 2: SESSAO_CONSULTA -->
  <g transform="translate(520, 140)" filter="url(#softShadow)">
    <rect width="250" height="225" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <path d="M 0,10 Q 0,0 10,0 L 240,0 Q 250,0 250,10 L 250,42 L 0,42 Z" fill="url(#gradSession)"/>
    <text x="125" y="27" fill="#ffffff" font-size="14.5" font-weight="bold" text-anchor="middle" letter-spacing="0.5">SESSAO_CONSULTA</text>
    
    <text x="16" y="66" font-size="12" fill="#0f172a" font-weight="bold">● id_sessao (PK)</text>
    <text x="16" y="88" font-size="12" fill="#334155">○ data_hora</text>
    <text x="16" y="110" font-size="12" fill="#334155">○ modalidade (Pres/Rem)</text>
    <text x="16" y="132" font-size="12" fill="#334155">○ status (Agend/Concl...)</text>
    <text x="16" y="154" font-size="12" fill="#334155">○ notas_iniciais</text>
    <text x="16" y="176" font-size="12" fill="#334155">○ notas_evolucao</text>
    <text x="16" y="198" font-size="12" fill="#334155">○ motivo_cancelamento</text>
  </g>

  <!-- ENTIDADE 3: PSICOLOGO -->
  <g transform="translate(940, 140)" filter="url(#softShadow)">
    <rect width="240" height="210" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <path d="M 0,10 Q 0,0 10,0 L 230,0 Q 240,0 240,10 L 240,42 L 0,42 Z" fill="url(#gradDoctor)"/>
    <text x="120" y="27" fill="#ffffff" font-size="14.5" font-weight="bold" text-anchor="middle" letter-spacing="0.5">PSICOLOGO</text>
    
    <text x="16" y="66" font-size="12" fill="#0f172a" font-weight="bold">● id_psicologo (PK)</text>
    <text x="16" y="88" font-size="12" fill="#334155">○ nome</text>
    <text x="16" y="110" font-size="12" fill="#334155">○ crp (registro único)</text>
    <text x="16" y="132" font-size="12" fill="#334155">○ email / telefone</text>
    <text x="16" y="154" font-size="12" fill="#334155">○ abordagem_teorica</text>
    <text x="16" y="176" font-size="12" fill="#334155">○ ativo (status)</text>
  </g>

  <!-- ENTIDADE 4: PRONTUARIO / EVOLUCAO -->
  <g transform="translate(40, 510)" filter="url(#softShadow)">
    <rect width="240" height="150" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <path d="M 0,10 Q 0,0 10,0 L 230,0 Q 240,0 240,10 L 240,40 L 0,40 Z" fill="url(#gradHistory)"/>
    <text x="120" y="25" fill="#ffffff" font-size="13.5" font-weight="bold" text-anchor="middle" letter-spacing="0.5">PRONTUARIO / EVOLUCAO</text>
    
    <text x="16" y="65" font-size="12" fill="#0f172a" font-weight="bold">● id_historico (PK)</text>
    <text x="16" y="88" font-size="12" fill="#334155">○ data_registro</text>
    <text x="16" y="110" font-size="12" fill="#334155">○ anotacao_evolucao</text>
    <text x="16" y="132" font-size="12" fill="#334155">○ tipo_registro</text>
  </g>

  <!-- ======================================================== -->
  <!-- LEGENDA DO MODELO -->
  <!-- ======================================================== -->
  <g transform="translate(540, 640)" filter="url(#softShadow)">
    <rect width="640" height="70" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <text x="20" y="24" font-size="11.5" font-weight="bold" fill="#0f172a" letter-spacing="0.5">LEGENDA DO MODELO CONCEITUAL:</text>
    
    <circle cx="28" cy="48" r="5" fill="#0f172a"/>
    <text x="40" y="52" font-size="11" fill="#475569">Identificador (PK)</text>
    
    <circle cx="170" cy="48" r="4.5" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
    <text x="182" y="52" font-size="11" fill="#475569">Atributo Descritivo</text>
    
    <polygon points="315,44 323,48 315,52 307,48" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
    <text x="330" y="52" font-size="11" fill="#475569">Relacionamento</text>
    
    <rect x="440" y="38" width="40" height="20" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
    <text x="460" y="52" font-size="10.5" font-weight="bold" fill="#0f172a" text-anchor="middle">(1, N)</text>
    <text x="490" y="52" font-size="11" fill="#475569">Cardinalidade Mín/Máx</text>
  </g>

</svg>'''
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(svg_content)
    print(f"Diagrama conceitual corrigido salvo em {filepath}")

if __name__ == "__main__":
    dir1 = r"C:\Users\ysipi\OneDrive\Documentos\Projeto_Clinica\meu-projeto-clinica"
    dir2 = r"C:\Users\ysipi\OneDrive\Documentos\Projeto_Clinica\Entrega_Modelagem_e_Regras_Clinica"

    generate_fixed_conceptual_svg(os.path.join(dir1, "diagrama_conceitual.svg"))
    generate_fixed_conceptual_svg(os.path.join(dir2, "diagrama_conceitual.svg"))
    
    # Also update HTML in delivery directory
    shutil.copy2(
        os.path.join(dir1, "visualizar_documento_e_diagramas.html"),
        os.path.join(dir2, "visualizar_documento_e_diagramas.html")
    )
    print("Atualizado com sucesso!")
