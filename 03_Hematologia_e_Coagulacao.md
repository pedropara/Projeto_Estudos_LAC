# 03 — Hematologia Clínica e Coagulação na Bancada

> **Objetivo:** Dominar a leitura crítica do contador hematológico (3 ou 5 partes), saber exatamente **quando fazer e ler lâmina (hematoscopia)** dentro do padrão atual **ICSH/PNCQ**, evitar as 5 grandes armadilhas analíticas que causam erros graves e conduzir com segurança os testes de coagulação (TP/INR e TTPa).

---

## 1. Como Funcionam os Contadores da Rotina (3 Partes vs. 5 Partes)

Em um laboratório municipal pequeno, você encontrará um destes dois perfis:
1. **Contador de 3 Partes (Impedância elétrica / Princípio de Coulter + Fotometria p/ Hb):**
   * Separa leucócitos por volume após lise parcial em 3 picos no histograma WBC:
     * **Linfócitos** (pequenos: 35–90 fL)
     * **MID / MXD ("Células Médias": 90–160 fL):** Engloba **Monócitos + Eosinófilos + Basófilos + Precursores imaturos (bastonetes/metamielócitos/blastos)!**
     * **Granulócitos / Neutrófilos** (grandes: > 160 fL)
   * **REGRA VITAL DO 3 PARTES:** Sempre que a fração **MID / MXD estiver aumentada (> 10–12% ou > 0,8–1,0 mil/µL)** ou houver flag `M2 / G1 / G2`, **É OBRIGATÓRIO FAZER LÂMINA** e contagem diferencial manual de 100 células! Um contador de 3 partes não diferencia eosinofilia parasitária/alérgica de monocitose viral ou de **blastos leucêmicos**!
2. **Contador de 5 Partes (Impedância + Dispersão a Laser / Citometria óptica):**
   * Separa **Neutrófilos, Linfócitos, Monócitos, Eosinófilos e Basófilos** no *scattergram* (diagrama de dispersão), mas **não separa bastonetes com exatidão absoluta** nem identifica com certeza o tipo de blasto → flags de `Immature Gran / Left Shift / Atypical Lymph / Blasts` também exigem lâmina!

---

## 2. As 5 Armadilhas Clássicas do Hemograma Automatizado (Nunca Caia Nelas!)

### Armadilha 1: Pseudotrombocitopenia Dependentes de EDTA (A mais comum!)
* **O que acontece:** O contador solta **Plaquetas = 18.000/µL** (valor de pânico!) em um paciente do Centro de Saúde que veio fazer exame de rotina e **não tem nenhum sangramento, petéquia ou hematoma**.
* **Causas:**
  1. **Microcoágulo na coleta difícil:** Consome plaquetas no tubo.
  2. **Anticorpos antiplaquetários EDTA-dependentes** ou **satelitismo plaquetário** (plaquetas grudadas ao redor dos neutrófilos): o EDTA altera a glicoproteína IIb/IIIa em temperatura ambiente e faz as plaquetas formarem **grumos gigantes** que o aparelho não conta como plaquetas (às vezes conta como pequenos leucócitos!).
* **Conduta Obrigatória ANTES de liberar Qualquer Plaquetopenia (< 100.000/µL, ou < 150.000/µL pela 1ª vez):**
  1. Passar palito no tubo para checar microcoágulo.
  2. **Fazer esfregaço sanguíneo e olhar a borda/franja da lâmina!** Se houver **agregados/grumos plaquetários**, a plaquetopenia é **FALSA (artefatual)**!
  3. **Como resolver o caso de agregação pelo EDTA:**
     * Tentar agitação vigorosa em **vórtex por 1 a 2 minutos** (desfaz parte dos grumos recentes) e/ou aquecer a 37 °C;
     * Solicitar nova coleta em **tubo Azul de Citrato de Sódio 3,2%** (e paralelo em EDTA processado imediatamente a 37 °C). *Atenção: no tubo de Citrato, como há 1 parte líquida de citrato para 9 partes de sangue, **multiplique a contagem de plaquetas do aparelho por 1,1** para corrigir a diluição!*

### Armadilha 2: Eritroblastos (NRBC) Elevando Falsamente os Leucócitos!
* **O que acontece:** O reagente lisante rompe as hemácias maduras para contar os núcleos dos leucócitos. Como os **eritroblastos (hemácias jovens nucleadas)** têm núcleo, eles não lisam no contador de 3 partes (e em muitos de 5 partes básicos) e **são contados junto com os linfócitos/leucócitos!**
* *Onde aparece:* Recém-nascidos, anemia falciforme, talassemia maior, anemias hemolíticas graves, hemorragias agudas.
* **Fórmula Obrigatória de Correção dos Leucócitos** (quando contar $\ge 5$ eritroblastos a cada 100 leucócitos na lâmina, caso o equipamento não tenha canal específico de NRBC):
  $$\text{Leucócitos Corrigidos (/µL)} = \frac{\text{Leucócitos do Aparelho} \times 100}{100 + \text{Nº de Eritroblastos contados em 100 leucócitos}}$$
  *Exemplo:* Aparelho deu $20.000\text{ leucócitos/µL}$. Na lâmina você contou 100 leucócitos e viu **25 eritroblastos** no mesmo percurso → $\frac{20.000 \times 100}{125} = \mathbf{16.000\text{ leucócitos/µL}}$ reais! Relate a presença de eritroblastos em observação (ou por 100 leucócitos).

### Armadilha 3: Regra dos 3 e CHCM > 36,5 g/dL (Crioaglutininas ou Lipemia!)
Em hemácias normais normocrômicas, vale aproximadamente a **Regra dos 3**:
$$\text{Hemácias (milhões)} \times 3 \approx \text{Hemoglobina (g/dL)} \qquad \text{e} \qquad \text{Hemoglobina} \times 3 \approx \text{Hematócrito (\%)}$$
Além disso, biologicamente quase não cabe mais do que **36 a 37 g/dL de hemoglobina** dentro da hemácia (**CHCM normal: 31,5 a 36,0 g/dL** — única exceção fisiológica real de CHCM entre 36 e 38 g/dL é a **Esferocitose Hereditária**!).
* **Se o aparelho soltar CHCM = 41 g/dL ou 48 g/dL, PARE! Tem artefato!**
  1. **Crioaglutinina (aglutinação a frio das hemácias):** O aparelho conta 2 ou 3 hemácias grudadas como **1 única hemácia gigante** → **Hemácias caem absurdamente** (ex.: 1,4 milhão), **VCM sobe para 125–140 fL**, Hematócrito calculado cai, mas a **Hemoglobina (medida após lisar tudo) fica normal (ex.: 13,0 g/dL)** → o CHCM explode para > 45 g/dL!
     * **Solução:** Incubar o tubo de EDTA em **banho-maria a 37 °C por 15 a 30 minutos** e passar imediatamente ainda morno no aparelho! Tudo volta ao normal!
  2. **Lipemia intensa (soro leitoso) ou Leucocitose extrema (> 100.000/µL):** Turva a câmara de leitura da hemoglobina → **Hemoglobina falsamente alta**, subindo HCM e CHCM! Confirme centrifugando micro-hematócrito ou verificando o plasma turvo (pode-se fazer substituição isovolumétrica do plasma lipêmico por diluente isotônico do próprio aparelho para corrigir a Hb!).

### Armadilha 4: Neutropenia Constitucional Benigna (Étnica / Duffy-null)
* Muito frequente na população brasileira! Adultos saudáveis, assintomáticos, sem infecções de repetição, que mantêm **Neutrófilos entre 800 e 1.500/µL** (Leucócitos totais ~2.800 a 3.800/µL) em todos os exames há anos, sem alterações morfológicas na lâmina. Confira sempre o histórico do paciente!

### Armadilha 5: Esfregaço Mal Feito ou Demorado (> 4–6h no EDTA)
* Sangue guardado muitas horas em EDTA antes de estender a lâmina cria artefatos: **equinócitos (hemácias crenadas)**, **vacuolização de neutrófilos/monócitos**, picnose nuclear imitando apoptose e desgranulação plaquetária. Sempre faça a lâmina o mais cedo possível (ideal < 3–4h da coleta)!

---

## 3. Quando Fazer Lâmina? (Critérios Práticos de Revisão Microscópica)

Não é preciso ler lâmina de 100% dos hemogramas normais sem flags, mas **SEMPRE faça e leia lâmina (corante Panótico Rápido bem filtrado/trocado ou May-Grünwald-Giemsa)** quando houver qualquer um destes gatilhos:
1. Qualquer **flag/alarme morfológico** do contador (Blastos, IG/Desvio, Linfócitos Atípicos, Agregados Plaquetários, NRBC, Histograma sem separação entre populações).
2. **Hemoglobina $< 10,0\text{ g/dL}$** (ou $> 18,0\text{ g/dL}$), **VCM $< 75\text{ fL}$ ou $> 100\text{ fL}$**, **RDW $> 16\%$**, **CHCM $> 36,5\text{ g/dL}$**.
3. **Leucócitos $< 3.500/\mu\text{L}$ ou $> 13.000/\mu\text{L}$** (adultos), ou fração **MID/MXD $> 10\%$** em contador de 3 partes.
4. **Plaquetas $< 100.000/\mu\text{L}$** (ou $< 150.000/\mu\text{L}$ sem histórico anterior) ou **$> 600.000/\mu\text{L}$** (ou flag de macroplaquetas/fragmentos).
5. Crianças recém-nascidas / lactentes pequenos ou pedido médico expresso de pesquisa morfológica / suspeita hematológica / dengue.

---

## 4. Guia Rápido de Hematoscopia Padronizada (ICSH / PNCQ)

### Série Vermelha — Interpretação Combinada (VCM + RDW + Lâmina)
* **Microcítica e Hipocrômica ($\text{VCM} < 80\text{ fL}$):**
  * **RDW alto (> 15%) + Hipocromia/Anisocitose + Eliptócitos ("em charuto") + Trombocitose reacional:** Clássico de **Anemia Ferropriva** (confirmar com Ferritina baixa!).
  * **RDW normal/discreto (12–14%) + Contagem de Hemácias ALTA (> 5,2 milhões) + VCM bem baixo (60–72 fL) + Codócitos (células em alvo) / Pontilhado basófilo:** Clássico de **Traço Talassêmico ($\beta$-talassemia menor)**! *Cuidado: na UBS muitos pacientes com traço talassêmico recebem sulfato ferroso por engano achando que é falta de ferro!*
* **Macrocítica ($\text{VCM} > 100\text{ fL}$):**
  * **VCM 100–110 fL sem anemia grave:** Etilismo crônico, hipotireoidismo, hepatopatia, uso de medicamentos (hidroxiureia, metotrexato, anticonvulsivantes, antirretrovirais) ou **reticulocitose** (policromasia intensa na lâmina!).
  * **VCM > 110 fL + Macro-ovalócitos + Neutrófilos Hipersegmentados ($\ge 5\%$ com 5 lóbulos ou qualquer um com $\ge 6$ lóbulos) + Pancitopenia:** Clássico de **Anemia Megaloblástica (Deficiência de Vitamina B12 ou Ácido Fólico)**.
* **Poiquilócitos Críticos que NUNCA podem passar batidos:**
  * **Drepanócitos (hemácias em foice):** Doença falciforme.
  * **Esquizócitos (capacetes, triângulos, fragmentos cortados):** Hemólise microangiopática (PTT, SHU, CIVD, Síndrome HELLP na gestante!) — **emergência médica!**.
  * **Esferócitos (pequenas, redondas, densas, sem halo central pálido):** Esferocitose hereditária ou Anemia Hemolítica Autoimune (Coombs direto +).
  * **Dacriócitos (em gota/lágrima):** Mielofibrose / infiltração medular (ou talassemias graves).

### Série Branca — Pontos-Chave na UBS
* **Desvio à Esquerda (Infecção Bacteriana Aguda / Inflamação):** Aumento de **bastonetes** (e em casos mais intensos: metamielócitos e mielócitos), frequentemente acompanhado de **granulações tóxicas grosseiras**, vacuolização citoplasmática e corpos de Döhle nos neutrófilos. *(Nota ICSH: bastonete exige que o istmo nuclear não tenha filamento fino e mantenha largura $\ge 1/3$ do lóbulo mais largo; na dúvida entre bastonete e segmentado dobrado, classifique como **segmentado** para não criar falsos desvios à esquerda!)*
* **Quadro Viral Clássico na UBS (ex.: Dengue!):**
  * **Dengue (dias 3 a 7):** Leucopenia ($1.800\text{ a }3.500/\mu\text{L}$), neutropenia, presença marcante de **Linfócitos Reativos (muitas vezes linfoplasmocitoides com citoplasma azul intenso!)**, **Plaquetopenia progressiva** e **AUMENTO DO HEMATÓCRITO (> 10–20% acima do basal = hemoconcentração / extravasamento plasmático = SINAL DE ALARME DA DENGUE!)**.
* **Linfócito Reativo vs. Blasto Leucêmico (Diferenciação Vital!):**
  * **Linfócito Reativo (Benigno):** Célula grande e pleomórfica ("variada"), citoplasma abundante basofílico que **se molda ("abraça") ao redor das hemácias vizinhas** (efeito *ballerina skirt*), cromatina mais condensada/heterogênea.
  * **Blasto (Suspeita de Leucemia Aguda — Alerta Crítico!):** População monomórfica ("todas parecidas"), alta relação núcleo/citoplasma, **cromatina frouxa/fina ("rendada/aveludada")**, presença de **1 ou mais nucléolos evidentes** (e se houver **Bastonete de Auer** no citoplasma, patognomônico de linhagem mieloide aguda!). **Nunca libere "blastos" sem revisar com calma; descreva como células imaturas de aspecto blástico e contate imediatamente o médico!**

---

### Galeria Fotográfica Rápida — Série Branca (Fórmula Normal, Desvio e Alertas)

| Fotomicrografia (100x) | Célula / Achado | Chaves Morfológicas na Lâmina |
| :---: | :--- | :--- |
| ![Neutrófilo Segmentado](assets/atlas/photos/hem_neutrophil_seg.jpg) | **Neutrófilo Segmentado** | 3 a 4 lóbulos unidos por **filamento fino**; granulação fina rósea. |
| ![Neutrófilo Bastonete](assets/atlas/photos/hem_band_cell.jpg) | **Neutrófilo Bastonete** | Núcleo em **"C / ferradura"** sem estrangulamento filiforme (istmo $\ge 1/3$ do lóbulo). Desvio à esquerda! |
| ![Granulações Tóxicas](assets/atlas/photos/hem_toxic_gran.jpg) | **Granulações Tóxicas** | Grânulos azurofílicos escuros grosseiros no citoplasma do neutrófilo (infecção bacteriana / sepse). |
| ![Neutrófilo Hipersegmentado](assets/atlas/photos/hem_hyperseg.jpg) | **Neutrófilo Hipersegmentado** | $\ge 6$ lóbulos nucleares (ou $\ge 5\%$ com 5 lóbulos) $\rightarrow$ **Anemia Megaloblástica (B12/Folato)**. |
| ![Eosinófilo](assets/atlas/photos/hem_eosinophil.jpg) | **Eosinófilo** | Núcleo **bilobulado** + grânulos esféricos grandes **vermelho-alaranjados** (parasitoses / alergias). |
| ![Basófilo](assets/atlas/photos/hem_basophil.jpg) | **Basófilo** | Grânulos grosseiros **roxo-escuros/pretos cobrindo o núcleo** (se elevado com desvio escalonado: pensar em LMC!). |
| ![Monócito](assets/atlas/photos/hem_monocyte.jpg) | **Monócito** | Maior leucócito; núcleo **reniforme/dobrado**, citoplasma **azul-acinzentado** com pequenos vacúolos. |
| ![Linfócito Maduro](assets/atlas/photos/hem_lymphocyte.jpg) | **Linfócito Típico Maduro** | Pequeno, cromatina condensada e fino halo de citoplasma **azul-claro** *(predomina em crianças $< 5$ anos!)*. |
| ![Linfócito Reativo](assets/atlas/photos/hem_reactive_lymph.jpg) | **Linfócito Reativo** | Grande, pleomórfico, borda basofílica que **abraça/molda as hemácias vizinhas** *(Dengue / viroses!)*. |
| ![Mieloblasto com Bastonete de Auer](assets/atlas/photos/hem_blast_auer.jpg) | **Blasto com Bastonete de Auer** | **VALOR CRÍTICO!** Cromatina fina rendada, **nucléolos** visíveis + bastão vermelho-azurofílico (**LMA**). |

---

### Galeria Fotográfica Rápida — Série Vermelha e Hemoparasitas

| Fotomicrografia (100x) | Achado Eritrocitário / Parasita | Significado Clínico Direto |
| :---: | :--- | :--- |
| ![Eliptócito em charuto](assets/atlas/photos/hem_elliptocyte.jpg) | **Eliptócito / Célula em Charuto** | Pontas **arredondadas** + hipocromia $\rightarrow$ muito comum na **Anemia Ferropriva**! |
| ![Drepanócitos](assets/atlas/photos/hem_sickle.jpg) | **Drepanócitos (Em Foice)** | Meia-lua com **pontas afiladas rígidas** $\rightarrow$ **Anemia Falciforme**. |
| ![Esquizócitos](assets/atlas/photos/hem_schistocyte.jpg) | **Esquizócitos (Fragmentos)** | Capacetes e triângulos cortados sem halo $\rightarrow$ **PTT, SHU, CIVD, Síndrome HELLP!** |
| ![Codócitos](assets/atlas/photos/hem_target.jpg) | **Codócitos (Em Alvo)** | Centro corado em alvo $\rightarrow$ **Traço Talassêmico**, HbC, hepatopatias. |
| ![Esferócitos](assets/atlas/photos/hem_spherocyte.jpg) | **Esferócitos** | Pequenos, redondos, densos, **sem halo central** ($\text{CHCM} > 36$) $\rightarrow$ Esferocitose / AHAI. |
| ![Dacriócitos](assets/atlas/photos/hem_dacrocyte.jpg) | **Dacriócitos (Em Lágrima)** | Caudas em direções variadas $\rightarrow$ **Mielofibrose** / infiltração medular. |
| ![Acantócitos](assets/atlas/photos/hem_acanthocyte.jpg) | **Acantócitos** | Espículas **irregulares** em clava sem halo central $\rightarrow$ Cirrose grave / pós-esplenectomia. |
| ![Pontilhado Basófilo](assets/atlas/photos/hem_stippling.jpg) | **Pontilhado Basófilo** | Pontinhos azul-escuros **dentro** da hemácia $\rightarrow$ **Traço $\beta$-Talassêmico** / Intoxicação por Chumbo. |
| ![Howell-Jolly](assets/atlas/photos/hem_howell_jolly.jpg) | **Corpúsculo de Howell-Jolly** | Esfera única roxo-escura periférica (sem halo branco) $\rightarrow$ **Esplenectomia / Asplenia falciforme**. |
| ![Eritroblastos](assets/atlas/photos/hem_nrbc.jpg) | **Eritroblastos (NRBC)** | Núcleo "pingo de nanquim" + citoplasma róseo $\rightarrow$ **Corrigir leucometria se $\ge 5/100$ WBC!** |
| ![Reticulócitos](assets/atlas/photos/hem_reticulocyte.jpg) | **Reticulócitos (Supravital)** | Rede azul de RNA ribossômico (Azul de Cresil Brilhante) $\rightarrow$ avalia resposta medular! |
| ![Rouleaux](assets/atlas/photos/hem_rouleaux.jpg) | **Rouleaux ("Pilha de Moedas")** | Empilhamento organizado + VHS alto $\rightarrow$ investigar **Mieloma Múltiplo**! |
| ![Plasmodium vivax](assets/atlas/photos/hem_malaria_vivax.jpg) | ***Plasmodium vivax* (Malária)** | **CRÍTICO!** Hemácia aumentada + grânulos de Schüffner + trofozoítos ameboides/gametócitos. |
| ![Plasmodium falciparum](assets/atlas/photos/hem_malaria_falcip.jpg) | ***Plasmodium falciparum*** | **EMERGÊNCIA!** Hemácia tamanho normal com múltiplos anéis delicados ("fone de ouvido") / gametócito em banana. |

---

## 5. VHS e Coagulação Básica (TP/INR e TTPa)

### A. VHS (Velocidade de Hemossedimentação — Método Padrão de Westergren / ICSH)

![Guia Completo do VHS Método de Westergren](assets/tecnicas/vhs_westergren_passo_a_passo.svg)

* **O que mudou no VHS:** A leitura da **"2ª hora"** e o antigo **Índice de Katz** foram **abolidos** pelo ICSH e pela SBPC/ML! Libera-se **exclusivamente a leitura de 60 minutos (`mm` ou `mm/h`)**.
* **As 3 Fases Físicas em 60 Minutos:**
  1. **Agregação / *Rouleaux* (`0–10 min`):** Fibrinogênio e imunoglobulinas anulam o Potencial Zeta negativo das hemácias, empilhando-as como moedas.
  2. **Decantação Rápida (`10–50 min`):** Queda em velocidade constante máxima.
  3. **Compactação (`50–60 min`):** Empacotamento no fundo e leitura final.
* **Execução Passo a Passo (Westergren Modificado a partir do EDTA):**
  1. Sangue total em **EDTA** sem coágulos, em **temperatura ambiente ($18\text{–}25\text{ }^\circ\text{C}$)** (processar em até 4h da coleta em T.A. ou até 24h se refrigerado, aguardando voltar à T.A. antes de montar!). Homogeneizar 8–10x suaves.
  2. **Diluição obrigatória `4 : 1`:** Pipetar **$1.600\text{ }\mu\text{L}$ ($1,6\text{ mL}$) de Sangue EDTA + $400\text{ }\mu\text{L}$ ($0,4\text{ mL}$) de Citrato de Sódio $3,8\%$ (ou Salina $\text{NaCl } 0,85\%\text{–}0,9\%$)** e homogeneizar suavemente sem formar bolhas *(se usar tubo primário de tampa preta próprio de VHS, ele já vem diluído 4:1 — não diluir novamente!)*.
  3. Preencher a pipeta de Westergren ($200\text{ mm}$, Ø interno $2,55\text{ mm}$) exatamente até a marca **`0 mm`**, fixar **rigorosamente a $90^\circ$ na vertical** em estante nivelada isolada de centrífugas e ler em **exatos 60 minutos** do `0` até o topo das hemácias (**excluindo a camada esbranquiçada de leucócitos / *buffy coat***!).
* **Valores de Referência (1ª Hora):** Crianças: até $10\text{ mm}$ | Homens $< 50\text{a}$: até $15\text{ mm}$ ($\ge 50\text{a}$: $\le \text{Idade}/2$) | Mulheres $< 50\text{a}$: até $20\text{ mm}$ ($\ge 50\text{a}$: $\le [\text{Idade}+10]/2$).
* **Erros e Interferentes Críticos:**
  * **Aceleram (Falso $\uparrow$):** Tubo inclinado (**apenas $3^\circ$ eleva o VHS em 30%!**), vibração de centrífuga na bancada, calor ($> 25\text{ }^\circ\text{C}$), anemia/hematócrito baixo, macrocitose e gravidez.
  * **Retardam (Falso $\downarrow$):** Sangue velho ($> 4\text{h}$ fora da geladeira), sangue montado ainda frio, policitemia ($\text{Ht} > 55\%$), drepanócitos (falciforme), esferócitos e microcoágulos.
  * *(Consulte todas as demais técnicas hematológicas manuais — Neubauer, Reticulócitos, Esfregaço/Colorações e Falcização — em [09_Manual_Passo_a_Passo_Tecnicas_de_Bancada.md](./09_Manual_Passo_a_Passo_Tecnicas_de_Bancada.md)).*

### B. Coagulação: TP (TAP / INR) e TTPa
Na UBS, os dois maiores motivos de pedido são: **pré-operatório** (cirurgias eletivas, catarata, hérnia) e **monitoramento de Varfarina (Marevan)** via **INR (RNI)**.

1. **Cuidados Pré-Analíticos Inegociáveis:**
   * Tubo **Azul (Citrato de Sódio 3,2% = 0,109 M)** preenchido exatamente no traço!
   * **Ajuste de Citrato para Hematócrito > 55%:** Usar a fórmula $C = (1,85 \times 10^{-3}) \times (100 - \text{Ht}) \times V_{\text{sangue}}$ para retirar o excesso de citrato do tubo antes da coleta.
   * Processar em até **4 horas** após a coleta!
2. **TP e Cálculo do INR:**
   * Avalia Via Extrínseca + Comum (**Fator VII**, X, V, II, Fibrinogênio).
   * $$\text{INR} = \left(\frac{\text{TP do Paciente (segundos)}}{\text{TP Normal Médio / Pool Normal (segundos)}}\right)^{\text{ISI}}$$
   * **CUIDADO AO TROCAR DE LOTE DE TROMBOPLASTINA!** Todo frasco/lote novo de reagente de TP vem com um **ISI (Índice de Sensibilidade Internacional)** específico na bula (ex.: 1,05 ou 1,28) e exige atualizar o **ISI e o Tempo do Controle/Pool Normal** no coagulômetro! Esquecer de trocar o ISI na mudança de lote gera erros graves de INR em pacientes anticoagulados!
   * **Faixa terapêutica habitual da Varfarina:** INR entre **2,0 e 3,0** (ou **2,5 a 3,5** em próteses valvares mecânicas). **INR > 4,5 ou > 5,0 é VALOR CRÍTICO (risco de hemorragia grave) — comunicar imediatamente!**
3. **TTPa (Tempo de Tromboplastina Parcial Ativada):**
   * Avalia Via Intrínseca + Comum (Fatores XII, XI, IX, VIII, X, V, II, Fibrinogênio) e Heparina não fracionada. Relatado em segundos e Relação Paciente/Normal (normal geralmente até 1,20–1,25).
