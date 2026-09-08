import html
import os
import shutil

def create_drawio_xml_conceptual():
    return '''<mxfile host="app.diagrams.net" modified="2026-09-03T23:20:00.000Z" agent="5.0" version="21.0.0" type="device">
  <diagram id="mer_clinica" name="Diagrama Conceitual MER">
    <mxGraphModel dx="1200" dy="800" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="1200" pageHeight="800" math="0" shadow="1">
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
        
        <!-- Banner Titulo -->
        <mxCell id="title" value="&lt;b&gt;DIAGRAMA CONCEITUAL (MER) — SISTEMA PSICOCLIN&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 12px;&quot;&gt;Modelo Entidade-Relacionamento com Entidades, Atributos e Cardinalidades&lt;/font&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#0f172a;strokeColor=#1e293b;fontColor=#38bdf8;fontSize=15;align=center;" vertex="1" parent="1">
          <mxGeometry x="40" y="30" width="1120" height="60" as="geometry"/>
        </mxCell>

        <!-- ENTIDADE: PACIENTE -->
        <mxCell id="ent_paciente" value="&lt;b&gt;PACIENTE&lt;/b&gt;&lt;hr&gt;&lt;p align=&quot;left&quot; style=&quot;margin:0px;padding-left:4px;&quot;&gt;&lt;b&gt;● id_paciente (PK)&lt;/b&gt;&lt;br&gt;○ nome&lt;br&gt;○ cpf (único)&lt;br&gt;○ data_nascimento&lt;br&gt;○ email / telefone&lt;br&gt;○ queixa_principal&lt;br&gt;○ ativo (status)&lt;/p&gt;" style="swimlane;fontStyle=0;childLayout=stackLayout;horizontal=1;startSize=30;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=1;marginBottom=0;whiteSpace=wrap;html=1;fillColor=#2563eb;fontColor=#ffffff;strokeColor=#1d4ed8;rounded=1;shadow=1;" vertex="1" parent="1">
          <mxGeometry x="60" y="140" width="220" height="190" as="geometry"/>
        </mxCell>

        <!-- ENTIDADE: SESSAO_CONSULTA -->
        <mxCell id="ent_sessao" value="&lt;b&gt;SESSAO_CONSULTA&lt;/b&gt;&lt;hr&gt;&lt;p align=&quot;left&quot; style=&quot;margin:0px;padding-left:4px;&quot;&gt;&lt;b&gt;● id_sessao (PK)&lt;/b&gt;&lt;br&gt;○ data_hora&lt;br&gt;○ modalidade (Pres/Rem)&lt;br&gt;○ status (Agend/Concl)&lt;br&gt;○ notas_iniciais&lt;br&gt;○ notas_evolucao&lt;br&gt;○ motivo_cancelamento&lt;/p&gt;" style="swimlane;fontStyle=0;childLayout=stackLayout;horizontal=1;startSize=30;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=1;marginBottom=0;whiteSpace=wrap;html=1;fillColor=#7c3aed;fontColor=#ffffff;strokeColor=#6d28d9;rounded=1;shadow=1;" vertex="1" parent="1">
          <mxGeometry x="500" y="140" width="230" height="190" as="geometry"/>
        </mxCell>

        <!-- ENTIDADE: PSICOLOGO -->
        <mxCell id="ent_psicologo" value="&lt;b&gt;PSICOLOGO&lt;/b&gt;&lt;hr&gt;&lt;p align=&quot;left&quot; style=&quot;margin:0px;padding-left:4px;&quot;&gt;&lt;b&gt;● id_psicologo (PK)&lt;/b&gt;&lt;br&gt;○ nome&lt;br&gt;○ crp (registro único)&lt;br&gt;○ email / telefone&lt;br&gt;○ abordagem_teorica&lt;br&gt;○ ativo (status)&lt;/p&gt;" style="swimlane;fontStyle=0;childLayout=stackLayout;horizontal=1;startSize=30;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=1;marginBottom=0;whiteSpace=wrap;html=1;fillColor=#0d9488;fontColor=#ffffff;strokeColor=#0f766e;rounded=1;shadow=1;" vertex="1" parent="1">
          <mxGeometry x="930" y="140" width="220" height="190" as="geometry"/>
        </mxCell>

        <!-- ENTIDADE: PRONTUARIO / EVOLUCAO -->
        <mxCell id="ent_prontuario" value="&lt;b&gt;PRONTUARIO / EVOLUCAO&lt;/b&gt;&lt;hr&gt;&lt;p align=&quot;left&quot; style=&quot;margin:0px;padding-left:4px;&quot;&gt;&lt;b&gt;● id_historico (PK)&lt;/b&gt;&lt;br&gt;○ data_registro&lt;br&gt;○ anotacao_evolucao&lt;br&gt;○ tipo_registro&lt;/p&gt;" style="swimlane;fontStyle=0;childLayout=stackLayout;horizontal=1;startSize=30;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=1;marginBottom=0;whiteSpace=wrap;html=1;fillColor=#d97706;fontColor=#ffffff;strokeColor=#b45309;rounded=1;shadow=1;" vertex="1" parent="1">
          <mxGeometry x="60" y="470" width="220" height="150" as="geometry"/>
        </mxCell>

        <!-- RELACIONAMENTO 1: AGENDA / REALIZA -->
        <mxCell id="rel_realiza" value="&lt;b&gt;AGENDA /&lt;br&gt;REALIZA&lt;/b&gt;" style="rhombus;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#2563eb;strokeWidth=2;fontColor=#1e293b;shadow=1;" vertex="1" parent="1">
          <mxGeometry x="345" y="200" width="100" height="70" as="geometry"/>
        </mxCell>

        <!-- Conexao Paciente -> Realiza -->
        <mxCell id="edge_pac_realiza" value="&lt;b&gt;(1, N)&lt;/b&gt;" style="endArrow=none;html=1;rounded=0;strokeWidth=2;strokeColor=#475569;entryX=0;entryY=0.5;entryDx=0;entryDy=0;exitX=1;exitY=0.5;exitDx=0;exitDy=0;labelBackgroundColor=#e2e8f0;" edge="1" parent="1" source="ent_paciente" target="rel_realiza">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>

        <!-- Conexao Realiza -> Sessao -->
        <mxCell id="edge_realiza_sessao" value="&lt;b&gt;(1, 1)&lt;/b&gt;" style="endArrow=none;html=1;rounded=0;strokeWidth=2;strokeColor=#475569;exitX=1;exitY=0.5;exitDx=0;exitDy=0;entryX=0;entryY=0.5;entryDx=0;entryDy=0;labelBackgroundColor=#e2e8f0;" edge="1" parent="1" source="rel_realiza" target="ent_sessao">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>

        <!-- RELACIONAMENTO 2: CONDUZ -->
        <mxCell id="rel_conduz" value="&lt;b&gt;CONDUZ&lt;/b&gt;" style="rhombus;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#0d9488;strokeWidth=2;fontColor=#0f766e;shadow=1;" vertex="1" parent="1">
          <mxGeometry x="795" y="205" width="90" height="60" as="geometry"/>
        </mxCell>

        <!-- Conexao Sessao -> Conduz -->
        <mxCell id="edge_sessao_conduz" value="&lt;b&gt;(1, 1)&lt;/b&gt;" style="endArrow=none;html=1;rounded=0;strokeWidth=2;strokeColor=#475569;exitX=1;exitY=0.5;exitDx=0;exitDy=0;entryX=0;entryY=0.5;entryDx=0;entryDy=0;labelBackgroundColor=#e2e8f0;" edge="1" parent="1" source="ent_sessao" target="rel_conduz">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>

        <!-- Conexao Conduz -> Psicologo -->
        <mxCell id="edge_conduz_psi" value="&lt;b&gt;(1, N)&lt;/b&gt;" style="endArrow=none;html=1;rounded=0;strokeWidth=2;strokeColor=#475569;exitX=1;exitY=0.5;exitDx=0;exitDy=0;entryX=0;entryY=0.5;entryDx=0;entryDy=0;labelBackgroundColor=#e2e8f0;" edge="1" parent="1" source="rel_conduz" target="ent_psicologo">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>

        <!-- RELACIONAMENTO 3: POSSUI -->
        <mxCell id="rel_possui" value="&lt;b&gt;POSSUI&lt;/b&gt;" style="rhombus;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#d97706;strokeWidth=2;fontColor=#b45309;shadow=1;" vertex="1" parent="1">
          <mxGeometry x="125" y="370" width="90" height="60" as="geometry"/>
        </mxCell>

        <!-- Conexao Paciente -> Possui -->
        <mxCell id="edge_pac_possui" value="&lt;b&gt;(1, N)&lt;/b&gt;" style="endArrow=none;html=1;rounded=0;strokeWidth=2;strokeColor=#475569;exitX=0.5;exitY=1;exitDx=0;exitDy=0;entryX=0.5;entryY=0;entryDx=0;entryDy=0;labelBackgroundColor=#e2e8f0;" edge="1" parent="1" source="ent_paciente" target="rel_possui">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>

        <!-- Conexao Possui -> Prontuario -->
        <mxCell id="edge_possui_pront" value="&lt;b&gt;(1, 1)&lt;/b&gt;" style="endArrow=none;html=1;rounded=0;strokeWidth=2;strokeColor=#475569;exitX=0.5;exitY=1;exitDx=0;exitDy=0;entryX=0.5;entryY=0;entryDx=0;entryDy=0;labelBackgroundColor=#e2e8f0;" edge="1" parent="1" source="rel_possui" target="ent_prontuario">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>

        <!-- RELACIONAMENTO 4: GERA -->
        <mxCell id="rel_gera" value="&lt;b&gt;GERA&lt;/b&gt;" style="rhombus;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#64748b;strokeWidth=2;dashed=1;fontColor=#475569;shadow=1;" vertex="1" parent="1">
          <mxGeometry x="400" y="520" width="80" height="50" as="geometry"/>
        </mxCell>

        <mxCell id="edge_sessao_gera" value="&lt;b&gt;(0, 1)&lt;/b&gt;" style="endArrow=none;html=1;rounded=0;dashed=1;strokeWidth=2;strokeColor=#64748b;exitX=0.5;exitY=1;exitDx=0;exitDy=0;entryX=1;entryY=0.5;entryDx=0;entryDy=0;edgeStyle=orthogonalEdgeStyle;labelBackgroundColor=#e2e8f0;" edge="1" parent="1" source="ent_sessao" target="rel_gera">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>

        <mxCell id="edge_gera_pront" value="&lt;b&gt;(1, 1)&lt;/b&gt;" style="endArrow=none;html=1;rounded=0;dashed=1;strokeWidth=2;strokeColor=#64748b;exitX=0;exitY=0.5;exitDx=0;exitDy=0;entryX=1;entryY=0.5;entryDx=0;entryDy=0;labelBackgroundColor=#e2e8f0;" edge="1" parent="1" source="rel_gera" target="ent_prontuario">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>

        <!-- Legenda -->
        <mxCell id="legend" value="&lt;b&gt;LEGENDA DO MODELO:&lt;/b&gt;&amp;nbsp;&amp;nbsp;&amp;nbsp;&amp;nbsp;● Identificador (PK)&amp;nbsp;&amp;nbsp;&amp;nbsp;&amp;nbsp;○ Atributo Descritivo&amp;nbsp;&amp;nbsp;&amp;nbsp;&amp;nbsp;◇ Relacionamento&amp;nbsp;&amp;nbsp;&amp;nbsp;&amp;nbsp;&lt;b&gt;(1, 1) / (1, N)&lt;/b&gt; Cardinalidade Mín/Máx" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#cbd5e1;fontColor=#334155;fontSize=11;align=center;shadow=1;" vertex="1" parent="1">
          <mxGeometry x="510" y="580" width="640" height="40" as="geometry"/>
        </mxCell>

      </root>
    </mxGraphModel>
  </diagram>
</mxfile>'''

def create_drawio_xml_logical():
    return '''<mxfile host="app.diagrams.net" modified="2026-09-03T23:20:00.000Z" agent="5.0" version="21.0.0" type="device">
  <diagram id="relacional_clinica" name="Diagrama Logico Relacional">
    <mxGraphModel dx="1200" dy="800" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="1200" pageHeight="800" math="0" shadow="1">
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>

        <!-- Banner Titulo -->
        <mxCell id="title_log" value="&lt;b&gt;DIAGRAMA LÓGICO DE DADOS (MODELO RELACIONAL) — SISTEMA PSICOCLIN&lt;/b&gt;&lt;br&gt;&lt;font style=&quot;font-size: 12px;&quot;&gt;Tabelas com Chaves Primárias (PK), Estrangeiras (FK), Tipos de Dados e Restrições&lt;/font&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#0f172a;strokeColor=#1e293b;fontColor=#38bdf8;fontSize=15;align=center;" vertex="1" parent="1">
          <mxGeometry x="40" y="30" width="1120" height="60" as="geometry"/>
        </mxCell>

        <!-- TABELA: TB_PACIENTE -->
        <mxCell id="tb_paciente" value="&lt;b&gt;TB_PACIENTE&lt;/b&gt;&lt;hr&gt;&lt;p align=&quot;left&quot; style=&quot;margin:0px;padding-left:4px;&quot;&gt;&lt;b&gt;🔑 id_paciente&lt;/b&gt; : VARCHAR(36) PK&lt;br&gt;nome : VARCHAR(120) NOT NULL&lt;br&gt;&lt;b&gt;★ cpf&lt;/b&gt; : VARCHAR(14) UNIQUE, NN&lt;br&gt;data_nascimento : DATE NOT NULL&lt;br&gt;email : VARCHAR(100) NOT NULL&lt;br&gt;telefone : VARCHAR(20) NOT NULL&lt;br&gt;queixa_principal : TEXT&lt;br&gt;ativo : BOOLEAN DEFAULT 1&lt;/p&gt;" style="swimlane;fontStyle=0;childLayout=stackLayout;horizontal=1;startSize=30;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=1;marginBottom=0;whiteSpace=wrap;html=1;fillColor=#1e40af;fontColor=#ffffff;strokeColor=#1d4ed8;rounded=1;shadow=1;" vertex="1" parent="1">
          <mxGeometry x="40" y="140" width="290" height="230" as="geometry"/>
        </mxCell>

        <!-- TABELA: TB_SESSAO -->
        <mxCell id="tb_sessao" value="&lt;b&gt;TB_SESSAO&lt;/b&gt;&lt;hr&gt;&lt;p align=&quot;left&quot; style=&quot;margin:0px;padding-left:4px;&quot;&gt;&lt;b&gt;🔑 id_sessao&lt;/b&gt; : VARCHAR(36) PK&lt;br&gt;&lt;b&gt;🔗 id_paciente&lt;/b&gt; : VARCHAR(36) FK&lt;br&gt;&lt;b&gt;🔗 id_psicologo&lt;/b&gt; : VARCHAR(36) FK&lt;br&gt;data_hora : DATETIME NOT NULL&lt;br&gt;modalidade : ENUM(&#39;Pres&#39;,&#39;Rem&#39;)&lt;br&gt;status : ENUM(&#39;Agend&#39;,&#39;Concl&#39;)&lt;br&gt;notas_iniciais : TEXT&lt;br&gt;notas_evolucao : TEXT&lt;br&gt;motivo_cancelamento : VARCHAR(255)&lt;br&gt;criado_em : TIMESTAMP&lt;/p&gt;" style="swimlane;fontStyle=0;childLayout=stackLayout;horizontal=1;startSize=30;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=1;marginBottom=0;whiteSpace=wrap;html=1;fillColor=#6b21a8;fontColor=#ffffff;strokeColor=#581c87;rounded=1;shadow=1;" vertex="1" parent="1">
          <mxGeometry x="450" y="140" width="280" height="270" as="geometry"/>
        </mxCell>

        <!-- TABELA: TB_PSICOLOGO -->
        <mxCell id="tb_psicologo" value="&lt;b&gt;TB_PSICOLOGO&lt;/b&gt;&lt;hr&gt;&lt;p align=&quot;left&quot; style=&quot;margin:0px;padding-left:4px;&quot;&gt;&lt;b&gt;🔑 id_psicologo&lt;/b&gt; : VARCHAR(36) PK&lt;br&gt;nome : VARCHAR(120) NOT NULL&lt;br&gt;&lt;b&gt;★ crp&lt;/b&gt; : VARCHAR(20) UNIQUE, NN&lt;br&gt;email : VARCHAR(100) NOT NULL&lt;br&gt;telefone : VARCHAR(20) NOT NULL&lt;br&gt;abordagem : ENUM(&#39;TCC&#39;,&#39;Psic&#39;)&lt;br&gt;ativo : BOOLEAN DEFAULT 1&lt;/p&gt;" style="swimlane;fontStyle=0;childLayout=stackLayout;horizontal=1;startSize=30;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=1;marginBottom=0;whiteSpace=wrap;html=1;fillColor=#0f766e;fontColor=#ffffff;strokeColor=#115e59;rounded=1;shadow=1;" vertex="1" parent="1">
          <mxGeometry x="850" y="140" width="290" height="210" as="geometry"/>
        </mxCell>

        <!-- TABELA: TB_PRONTUARIO_HISTORICO -->
        <mxCell id="tb_prontuario" value="&lt;b&gt;TB_PRONTUARIO_HISTORICO&lt;/b&gt;&lt;hr&gt;&lt;p align=&quot;left&quot; style=&quot;margin:0px;padding-left:4px;&quot;&gt;&lt;b&gt;🔑 id_historico&lt;/b&gt; : VARCHAR(36) PK&lt;br&gt;&lt;b&gt;🔗 id_paciente&lt;/b&gt; : VARCHAR(36) FK&lt;br&gt;&lt;b&gt;🔗 id_sessao&lt;/b&gt; : VARCHAR(36) FK (opt)&lt;br&gt;data_registro : DATETIME NOT NULL&lt;br&gt;anotacao_clinica : TEXT NOT NULL&lt;/p&gt;" style="swimlane;fontStyle=0;childLayout=stackLayout;horizontal=1;startSize=30;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=1;marginBottom=0;whiteSpace=wrap;html=1;fillColor=#b45309;fontColor=#ffffff;strokeColor=#92400e;rounded=1;shadow=1;" vertex="1" parent="1">
          <mxGeometry x="40" y="470" width="310" height="180" as="geometry"/>
        </mxCell>

        <!-- FK: Paciente -> Sessao -->
        <mxCell id="fk_pac_sessao" value="1:N (FK_SESSAO_PACIENTE)" style="edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;exitX=1;exitY=0.3;exitDx=0;exitDy=0;entryX=0;entryY=0.3;entryDx=0;entryDy=0;strokeWidth=2.5;strokeColor=#2563eb;" edge="1" parent="1" source="tb_paciente" target="tb_sessao">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>

        <!-- FK: Psicologo -> Sessao -->
        <mxCell id="fk_psi_sessao" value="1:N (FK_SESSAO_PSICOLOGO)" style="edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;exitX=0;exitY=0.3;exitDx=0;exitDy=0;entryX=1;entryY=0.4;entryDx=0;entryDy=0;strokeWidth=2.5;strokeColor=#0d9488;" edge="1" parent="1" source="tb_psicologo" target="tb_sessao">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>

        <!-- FK: Paciente -> Prontuario -->
        <mxCell id="fk_pac_pront" value="1:N (FK_HIST_PACIENTE)" style="edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;exitX=0.5;exitY=1;exitDx=0;exitDy=0;entryX=0.5;entryY=0;entryDx=0;entryDy=0;strokeWidth=2.5;strokeColor=#d97706;" edge="1" parent="1" source="tb_paciente" target="tb_prontuario">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>

        <!-- FK: Sessao -> Prontuario -->
        <mxCell id="fk_sessao_pront" value="1:1 (Opcional)" style="edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;dashed=1;exitX=0.5;exitY=1;exitDx=0;exitDy=0;entryX=1;entryY=0.5;entryDx=0;entryDy=0;strokeWidth=2;strokeColor=#7c3aed;" edge="1" parent="1" source="tb_sessao" target="tb_prontuario">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>

        <!-- Restricoes e Regras -->
        <mxCell id="box_restricoes" value="&lt;b&gt;RESTRIÇÕES DE INTEGRIDADE E REGRAS RELACIONAIS&lt;/b&gt;&lt;hr&gt;&lt;p align=&quot;left&quot; style=&quot;margin:0px;padding-left:6px;&quot;&gt;• &lt;b&gt;FK_SESSAO_PACIENTE:&lt;/b&gt; TB_SESSAO(id_paciente) → TB_PACIENTE(id_paciente) [ON DELETE RESTRICT]&lt;br&gt;• &lt;b&gt;FK_SESSAO_PSICOLOGO:&lt;/b&gt; TB_SESSAO(id_psicologo) → TB_PSICOLOGO(id_psicologo) [ON DELETE RESTRICT]&lt;br&gt;• &lt;b&gt;FK_HIST_PACIENTE:&lt;/b&gt; TB_PRONTUARIO(id_paciente) → TB_PACIENTE(id_paciente) [ON DELETE CASCADE]&lt;br&gt;• &lt;b&gt;UQ_PACIENTE_CPF &amp;amp; UQ_PSICOLOGO_CRP:&lt;/b&gt; Índices únicos garantem unicidade sem repetições.&lt;br&gt;• &lt;b&gt;IDX_CONFLITO_HORARIO:&lt;/b&gt; Índice composto em (id_psicologo, data_hora) bloqueia agendamentos simultâneos.&lt;/p&gt;" style="swimlane;fontStyle=0;childLayout=stackLayout;horizontal=1;startSize=26;horizontalStack=0;resizeParent=1;resizeParentMax=0;resizeLast=0;collapsible=1;marginBottom=0;whiteSpace=wrap;html=1;fillColor=#1e293b;fontColor=#f8fafc;strokeColor=#334155;rounded=1;shadow=1;" vertex="1" parent="1">
          <mxGeometry x="450" y="470" width="690" height="180" as="geometry"/>
        </mxCell>

      </root>
    </mxGraphModel>
  </diagram>
</mxfile>'''

def embed_drawio_into_svg(svg_path, drawio_xml, output_svg_path):
    with open(svg_path, 'r', encoding='utf-8') as f:
        svg_content = f.read()

    # Draw.io stores the raw or escaped mxfile inside content="..." or a <defs> block
    escaped_xml = html.escape(drawio_xml, quote=True)
    
    # Inject content attribute into the root <svg ...> tag
    if '<svg ' in svg_content and 'content="' not in svg_content:
        svg_with_drawio = svg_content.replace(
            '<svg ',
            f'<svg content="{escaped_xml}" ',
            1
        )
    else:
        svg_with_drawio = svg_content

    with open(output_svg_path, 'w', encoding='utf-8') as f:
        f.write(svg_with_drawio)
    print(f"SVG editavel Draw.io salvo em {output_svg_path}")

if __name__ == "__main__":
    dir1 = r"C:\Users\ysipi\OneDrive\Documentos\Projeto_Clinica\meu-projeto-clinica"
    dir2 = r"C:\Users\ysipi\OneDrive\Documentos\Projeto_Clinica\Entrega_Modelagem_e_Regras_Clinica"

    xml_conc = create_drawio_xml_conceptual()
    xml_log = create_drawio_xml_logical()

    for folder in [dir1, dir2]:
        # 1. Save native .drawio files
        drawio_conc_path = os.path.join(folder, "diagrama_conceitual.drawio")
        drawio_log_path = os.path.join(folder, "diagrama_logico.drawio")
        
        with open(drawio_conc_path, 'w', encoding='utf-8') as f:
            f.write(xml_conc)
        with open(drawio_log_path, 'w', encoding='utf-8') as f:
            f.write(xml_log)

        # 2. Embed drawio XML directly into the .svg files so Draw.io can open the .svg directly!
        svg_conc_path = os.path.join(folder, "diagrama_conceitual.svg")
        svg_log_path = os.path.join(folder, "diagrama_logico.svg")

        embed_drawio_into_svg(svg_conc_path, xml_conc, svg_conc_path)
        embed_drawio_into_svg(svg_log_path, xml_log, svg_log_path)

        # 3. Also create .drawio.svg copies (standard Draw.io naming format)
        shutil.copy2(svg_conc_path, os.path.join(folder, "diagrama_conceitual.drawio.svg"))
        shutil.copy2(svg_log_path, os.path.join(folder, "diagrama_logico.drawio.svg"))

    print("Sucesso absoluto! Arquivos Draw.io (.drawio e .svg compativeis) gerados!")
