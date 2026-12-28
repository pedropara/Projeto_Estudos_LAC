# POP-BIO-001 — Rotina de Bioquímica Clínica, Calibração, Linearidade e Diluições

| **[SMS / LABORATÓRIO MUNICIPAL]** | **PROCEDIMENTO OPERACIONAL PADRÃO (POP)** | **Código:** `POP-BIO-001` |
| :--- | :---: | :--- |
| **Setor:** Bioquímica Clínica | **Título:** Operação Analítica, Calibração, Diluições e Cálculos | **Versão:** `01` |
| **Vigência:** `[MM/2026]` a `[MM/2028]` | **Classificação ANVISA:** Serviço Tipo III (RDC 978/2025) | **Página:** `1 de 2` |

| Elaborado por: | Revisado por: | Aprovado por (Responsável Técnico): |
| :--- | :--- | :--- |
| **Nome:** `[Seu Nome]` — CRF `[00000]` | **Nome:** `[Revisão]` | **Nome:** `[RT]` — CRF `[00000]` |

---

## 1. OBJETIVO
Padronizar a execução diária das dosagens bioquímicas em soro, plasma e urina, incluindo inicialização do analisador, calibrações, controle interno, diluição de amostras acima da linearidade (e prevenção de depleção de substrato) e cálculos derivados padronizados (TFGe CKD-EPI 2021, LDL Martin/Hopkins e Colesterol Não-HDL).

## 2. AMOSTRAS, EQUIPAMENTOS E REAGENTES
* **Amostras:** Soro límpido livre de hemólise e fibrina (tubo seco ou gel separador centrifugado após 15–30 min de coagulação), Plasma fluoretado (glicemia/TOTG), Sangue total em EDTA (HbA1c) e Urina isolada (RAC / proteinúria).
* **Equipamento Principal:** Analisador Bioquímico `[Marca / Modelo / Nº Série]` e Analisador de Íons Seletivos `[Marca / Modelo]`.
* **Reagentes e Calibradores:** Kits diagnósticos registrados na ANVISA `[Fabricante — vide pasta de bulas vigentes da bancada]`, multicalibrador rastreável e água reagente tipo II (condutividade monitorada).

## 3. CONTROLE DA QUALIDADE E CALIBRAÇÃO
1. **Controle Interno Diário:** Processar **Soro Controle Nível 1 (Normal)** e **Nível 2 (Patológico)** antes da rotina, aplicando as Regras de Westgard (`POP-GER-002`).
2. **Quando Calibrar um Analito:**
   * Na abertura de um **novo lote** de reagente;
   * Quando o Controle Interno indicar **erro sistemático** ($2_{2s}$, $4_{1s}$) após descartar degradação do próprio controle;
   * Após manutenção óptica/hidráulica (troca de lâmpada, seringa, sonda ou cubetas de reação);
   * Na periodicidade máxima recomendada na bula de cada kit (ex.: Creatinina Jaffé e Fosfatase Alcalina exigem calibração mais frequente devido à instabilidade alcalina).

## 4. DESCRIÇÃO DO PROCEDIMENTO OPERACIONAL
1. Verificar temperatura da sala ($18\text{–}25\text{ }^\circ\text{C}$), nível de água reagente, solução de lavagem e esvaziar reservatório de descarte.
2. Executar rotina de inicialização (*Startup*), leitura do branco de cubetas/água e verificar ausência de bolhas nas seringas dosadoras.
3. Posicionar os reagentes refrigerados no carrossel do equipamento, verificando volume suficiente e ausência de espuma na superfície dos frascos (bolhas enganam o sensor capacitivo de nível!).
4. Processar o CIQ Nível 1 e Nível 2 e validar os resultados.
5. Inspecionar cada tubo de paciente antes de carregar:
   * Registrar visualmente presença de **Hemólise, Icterícia ou Lipemia (HIL)**;
   * Remover eventuais filamentos de **fibrina** com bastão aplicador descartável (ou recentrifugar) para evitar entupimento da sonda e pipetagem insuficiente.
6. Carregar a rotina e monitorar curvas de reação e alertas de absorbância.
7. Ao final do turno, executar obrigatoriamente a limpeza intensa da sonda/cubetas (*Shutdown* com solução detergente/hipoclorito conforme manual do equipamento) e retornar reagentes não refrigerados *on-board* para a geladeira ($2\text{–}8\text{ }^\circ\text{C}$).

## 5. TRATAMENTO DE AMOSTRAS ACIMA DA LINEARIDADE E DEPLEÇÃO DE SUBSTRATO
1. Nenhum resultado acima do **Limite de Linearidade da Bula** pode ser liberado diretamente.
2. **Atenção às Reações Cinéticas UV Decrescentes (340 nm — AST/TGO, ALT/TGP, Ureia UV):** Atividades enzimáticas extremas ($> 1.000\text{ U/L}$, ex.: hepatite viral aguda, dengue grave) consomem todo o NADH durante o tempo de retardo e geram resultados **falsamente baixos ou próximos de zero** com absorbância inicial baixa ($< 0,700$). Diante de alerta de depleção de substrato ou paciente ictérico com transaminases inesperadamente baixas, **repetir diluído 1:10**.
3. **Protocolo Padrão de Diluição Manual (quando não realizada automaticamente pelo aparelho):**
   * **Diluição 1:2 (Fator 2):** $100\text{ }\mu\text{L}$ de amostra + $100\text{ }\mu\text{L}$ de $\text{NaCl } 0,9\%$.
   * **Diluição 1:5 (Fator 5):** $50\text{ }\mu\text{L}$ de amostra + $200\text{ }\mu\text{L}$ de $\text{NaCl } 0,9\%$.
   * **Diluição 1:10 (Fator 10):** $50\text{ }\mu\text{L}$ de amostra + $450\text{ }\mu\text{L}$ de $\text{NaCl } 0,9\%$.
   * Homogeneizar bem, dosar e **multiplicar o valor obtido pelo Fator de Diluição**.

## 6. EQUAÇÕES PADRONIZADAS DE LAUDO
* **Colesterol Não-HDL:** $\text{Colesterol Total} - \text{HDL-C}$.
* **Colesterol LDL:** Equação de **Martin/Hopkins** configurada no LIS (não utilizar Friedewald se $\text{Triglicérides} > 400\text{ mg/dL}$).
* **Taxa de Filtração Glomerular Estimada (TFGe — Adultos $\ge 18$ anos):** Equação **CKD-EPI 2021 (sem variável raça)**, conforme diretriz conjunta SBPC/ML e SBN.
* **Razão Albumina/Creatinina Urinária (RAC):** $\frac{\text{Albumina urinária (mg/dL)}}{\text{Creatinina urinária (g/dL)}} = \text{mg/g de creatinina}$.

## 7. REFERÊNCIAS NORMATIVAS E TÉCNICAS
1. ANVISA. **RDC nº 978/2025**.
2. SBPC/ML, SBC, SBD, SBEM, SBAC. **Consenso Brasileiro para a Normatização da Determinação Laboratorial do Perfil Lipídico**.
3. SBPC/ML & SBN. **Padronização da Estimativa da Taxa de Filtração Glomerular (CKD-EPI 2021)**.
4. Sociedade Brasileira de Diabetes (SBD). **Diretriz Oficial da SBD vigente**.
