# Guia Prático de Retomada e Atualização em Análises Clínicas (LAC • SUS)

> **Perfil do Projeto:** Repositório completo de estudo, atualização técnica, **Atlas Visual de Microscopia**, **POPs e Fichas Padronizadas (RDC ANVISA 978/2025)**, **Simulados de Bancada** e **Calculadoras Clínicas** para Farmacêutico Generalista atuando em Laboratório de Pequeno Porte / Centro de Saúde Municipal (SUS) — da coleta à liberação do laudo.

---

## Como Acessar no PC e no Celular

1. **Pelo Celular ou Qualquer Computador (Online via GitHub Pages):**
   * Acesse o **Portal Web Interativo** publicado em: **https://pedropara.github.io/Projeto_Estudos_LAC/** (no celular, toque em *"Adicionar à Tela Inicial"* para instalar como **PWA offline**!).
   * Recursos interativos integrados: **Busca Global (`Ctrl+K`) com Acesso Rápido de Bancada**, **Modo Treino Cego + Quiz de Lâmina**, **Contador Diferencial Manual de 100 Leucócitos (teclado ou toque)**, **Cronômetros Múltiplos com alerta sonoro**, **Flashcards/Simulados persistentes** e **9 Calculadoras Clínicas** (incluindo Martin/Hopkins 180 células, Sampson/NIH, CKD-EPI 2021, Schwartz, RAC, Mentzer/IPR e RPM ↔ RCF).
   * Sempre que você editar qualquer arquivo `.md` ou `POP` no GitHub, o workflow automático valida o repositório, reconstrói o bundle e atualiza o site em menos de 1 minuto!
2. **Offline na Bancada (Sem Internet):**
   * Basta dar dois cliques em [index.html](./index.html) em qualquer computador com o repositório clonado/baixado. Se editar os arquivos `.md` localmente, rode `python scripts/build_bundle.py` para atualizar o pacote offline (e `python scripts/validate_project.py` para checar links, imagens e sintaxe).

---

## 1. Módulos de Estudo, Atualização e Atlas Visual

| Ordem | Arquivo | Conteúdo Principal | Prioridade |
| :---: | :--- | :--- | :---: |
| **00** | [00_O_Que_Mudou_Ultimos_10_Anos.md](./00_O_Que_Mudou_Ultimos_10_Anos.md) | **Choque de Atualização (2015 → 2026):** RDC 978/2025 (fim da RDC 302 e 786), BrCAST (novo "I"), jejum flexibilizado, CKD-EPI 2021, TOTG 1h, Martin/Hopkins, biotina e fluxograma reverso de sífilis. | **Crítica (Leia 1º)** |
| **01** | [01_Pre_Analitico_e_Coleta.md](./01_Pre_Analitico_e_Coleta.md) | Ordem dos tubos (vácuo vs. seringa/escalpe), punção difícil, regras atuais de jejum, coleta de urina/fezes/escarro, interferentes (HIL) e critérios objetivos de rejeição. | **Crítica (Dia 1)** |
| **02** | [02_Bioquimica_Clinica.md](./02_Bioquimica_Clinica.md) | Diabetes (SBD atual + gestante), Perfil Lipídico (Martin/Hopkins), Função Renal (CKD-EPI 2021 + RAC), Hepática, armadilha da depleção de substrato em cinética UV e diluições. | **Alta** |
| **03** | [03_Hematologia_e_Coagulacao.md](./03_Hematologia_e_Coagulacao.md) | Contadores de 3 e 5 partes, quando abrir lâmina, padrão ICSH/PNCQ, armadilhas (pseudotrombocitopenia por EDTA, eritroblastos, crioaglutininas), VHS, TP/INR e TTPa. | **Alta** |
| **04** | [04_Urinalise_e_Parasitologia.md](./04_Urinalise_e_Parasitologia.md) | EAS pela **ABNT NBR 15268:2025** (discrepâncias tira × sedimento, vitamina C, cilindros, cristais) + EPF (HPJ, Faust, Ritchie, Rugai/Baermann) e Sangue Oculto (FIT). | **Alta** |
| **05** | [05_Microbiologia_e_Culturas.md](./05_Microbiologia_e_Culturas.md) | Gram, BAAR (Ziehl-Neelsen — escala MS), Urocultura quantitativa, fluxogramas manuais de bancada, **Antibiograma BrCAST** e resistências intrínsecas. | **Alta** |
| **06** | [06_Imunologia_Sorologia_SUS.md](./06_Imunologia_Sorologia_SUS.md) | Sífilis (fluxograma reverso e diluição contra efeito prozona no VDRL), HIV, Hepatites B/C, Pré-Natal (Toxoplasmose + Avidez de IgG), Dengue (NS1 × IgM) e ABO/RhD. | **Média-Alta** |
| **07** | [07_Qualidade_RDC978_e_Consulta_Rapida.md](./07_Qualidade_RDC978_e_Consulta_Rapida.md) | Checklist **RDC 978/2025**, Regras de Westgard na prática, Biossegurança/PGRSS (RDC 222/2018), **Tabela de Valores Críticos (Pânico)** e Checklist Diário. | **Crítica** |
| **08** | [08_Atlas_Microscopia_Hemato_Urina_Fezes.md](./08_Atlas_Microscopia_Hemato_Urina_Fezes.md) | **Atlas Ilustrado (72 Fotografias Reais + Infográficos):** Tubos de coleta, HIL, Hematoscopia, Sedimentoscopia Urinária e Parasitologia. | **Alta (Microscopia)** |
| **09** | [09_Manual_Passo_a_Passo_Tecnicas_de_Bancada.md](./09_Manual_Passo_a_Passo_Tecnicas_de_Bancada.md) | **Receituário Técnico Passo a Passo:** **VHS (Westergren 4:1)**, Esfregaço/Colorações, Câmara de Neubauer, Reticulócitos, Falcização, TP/TTPa manual, ABO/Rh e Coombs em tubo, VDRL seriado, Látex, Ziehl fecal e provas microbiológicas (TSI, Coagulase, CAMP). | **Crítica (Execução)** |

---

## 2. POPs Padronizados e Fichas Imprimíveis (RDC ANVISA nº 978/2025)

Todos os POPs seguem o mesmo layout institucional padronizado e podem ter o cabeçalho personalizado e impresso em A4 diretamente na aba **POPs & Fichas** do Portal Web:

### Procedimentos Operacionais Padrão (`POPs/`):
* [00_MODELO_PADRAO_POP.md](./POPs/00_MODELO_PADRAO_POP.md) — **Matriz / Layout Padrão Institucional** para criação de novos POPs.
* [POP-GER-001](./POPs/POP-GER-001_Recepcao_Coleta_Triagem_e_Rejeicao.md) — Recepção, Identificação Inequívoca, Coleta Venosa, Triagem e Rejeição de Amostras.
* [POP-GER-002](./POPs/POP-GER-002_Controle_de_Qualidade_CIQ_CEQ_e_Temperaturas.md) — Controle Interno (CIQ / Westgard), Controle Externo (CEQ) e Monitoramento de Temperaturas.
* [POP-GER-003](./POPs/POP-GER-003_Comunicacao_de_Valores_Criticos_e_Liberacao.md) — Validação Pós-Analítica, Liberação de Laudos e Comunicação de Valores Críticos.
* [POP-GER-004](./POPs/POP-GER-004_Biosseguranca_Limpeza_Desinfeccao_e_PGRSS.md) — Biossegurança (NR-32), Desinfecção, PGRSS (RDC 222/2018) e Fluxo de Acidente Biológico.
* [POP-BIO-001](./POPs/POP-BIO-001_Rotina_de_Bioquimica_Calibracao_e_Diluicoes.md) — Rotina de Bioquímica Clínica, Calibração, Linearidade, Diluições e Equações Padronizadas.
* [POP-HEM-001](./POPs/POP-HEM-001_Hemograma_Hematoscopia_VHS_e_Coagulacao.md) — Hemograma, Critérios de Revisão de Lâmina (ICSH), Interferentes, VHS e Coagulação (TP/INR e TTPa).
* [POP-HEM-002](./POPs/POP-HEM-002_Velocidade_de_Hemossedimentacao_VHS_Westergren.md) — Determinação da Velocidade de Hemossedimentação (VHS) pelo Método Padrão de Westergren.
* [POP-URI-001](./POPs/POP-URI-001_Exame_de_Urina_Rotina_EAS_NBR15268.md) — Exame de Urina de Rotina (EAS) conforme **ABNT NBR 15268:2025**.
* [POP-PAR-001](./POPs/POP-PAR-001_Exame_Parasitologico_de_Fezes_e_PSOF.md) — Exame Parasitológico de Fezes (Direto, HPJ, Faust, Rugai) e Sangue Oculto (FIT).
* [POP-MIC-001](./POPs/POP-MIC-001_Urocultura_Gram_BAAR_e_Antibiograma_BrCAST.md) — Urocultura Quantitativa, Gram, Baciloscopia (BAAR) e Antibiograma (**BrCAST**).
* [POP-IMU-001](./POPs/POP-IMU-001_Imunologia_Sorologia_VDRL_Testes_Rapidos_e_Imunohematologia.md) — Imunologia, Sorologias SUS, VDRL (Anti-Prozona), Testes Rápidos, Beta-hCG e Imuno-Hematologia (ABO/RhD/Coombs).

### Planilhas e Fichas de Registro de Bancada (`Fichas/`):
* [FOR-QUA-001](./Fichas/FOR-QUA-001_Planilha_Mensal_Controle_de_Temperaturas.md) — Planilha Mensal de Controle Diário de Temperaturas e Umidade (Manhã / Tarde + Ação Corretiva).
* [FOR-QUA-002](./Fichas/FOR-QUA-002_Registro_de_Ocorrencias_CIQ_e_Manutencao.md) — Registro de Tratativa de Desvios do Controle Interno (CIQ) e Manutenções de Equipamentos.
* [FOR-QUA-003](./Fichas/FOR-QUA-003_Controle_de_Reagentes_Abertos_e_Remessa_Apoio.md) — Controle de Reagentes Abertos/Soluções Preparadas e Remessa ao Laboratório de Apoio / LACEN.
* [FOR-POS-001](./Fichas/FOR-POS-001_Livro_Registro_de_Valores_Criticos_e_Recoletas.md) — Livro de Comunicação de Valores Críticos (Pânico) e Registro de Amostras Rejeitadas / Recoletas.

---

## 3. Plano de Estudo Recomendado (4 Semanas)

* **Semana 1 (Choque de Atualização, Pré-Analítico e Qualidade):** Leia `00_O_Que_Mudou_Ultimos_10_Anos.md`, `01_Pre_Analitico_e_Coleta.md` e `07_Qualidade_RDC978_e_Consulta_Rapida.md`; revise os POPs gerais (`POP-GER-001` a `004`).
* **Semana 2 (Bioquímica e Hematologia):** Estude `02_Bioquimica_Clinica.md` e `03_Hematologia_e_Coagulacao.md`; treine o **Atlas de Hematologia** no Modo Treino Cego e resolva os casos clínicos no **Simulado**.
* **Semana 3 (Urinálise, Parasitologia e Imunologia/Pré-Natal):** Estude `04_Urinalise_e_Parasitologia.md` e `06_Imunologia_Sorologia_SUS.md`; pratique identificação de cristais, cilindros, cistos e ovos no **Atlas Visual**.
* **Semana 4 (Microbiologia e Antibiograma BrCAST):** Domine `05_Microbiologia_e_Culturas.md` e `POP-MIC-001`, baixando a tabela anual vigente em `brcast.org.br` para a bancada.
