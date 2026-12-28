# POP-HEM-001 — Hemograma Automatizado, Hematoscopia (ICSH), VHS e Coagulação

| **[SMS / LABORATÓRIO MUNICIPAL]** | **PROCEDIMENTO OPERACIONAL PADRÃO (POP)** | **Código:** `POP-HEM-001` |
| :--- | :---: | :--- |
| **Setor:** Hematologia e Coagulação | **Título:** Hemograma, Revisão de Lâmina, VHS, TP/INR e TTPa | **Versão:** `01` |
| **Vigência:** `[MM/2026]` a `[MM/2028]` | **Classificação ANVISA:** Serviço Tipo III (RDC 978/2025) | **Página:** `1 de 2` |

| Elaborado por: | Revisado por: | Aprovado por (Responsável Técnico): |
| :--- | :--- | :--- |
| **Nome:** `[Seu Nome]` — CRF `[00000]` | **Nome:** `[Revisão]` | **Nome:** `[RT]` — CRF `[00000]` |

---

## 1. OBJETIVO
Padronizar o processamento automatizado do hemograma, os critérios objetivos para confecção e leitura microscópica do esfregaço sanguíneo segundo o **ICSH/PNCQ**, a resolução de interferentes analíticos (pseudotrombocitopenia por EDTA, eritroblastos, crioaglutininas), a execução do VHS e os testes de coagulação (TP/INR e TTPa).

## 2. AMOSTRAS E EQUIPAMENTOS
* **Hemograma e VHS:** Sangue total em **EDTA K2/K3** respeitando a proporção sangue/anticoagulante, processado preferencialmente em até 4h da coleta.
* **Coagulação (TP/INR e TTPa):** Sangue total em **Citrato de Sódio 3,2% (0,109 M)** preenchido rigorosamente na marca indicadora (proporção 9:1), centrifugado a 1.500 x g por 15 min e analisado em até 4h.
* **Equipamentos:** Contador Hematológico `[Marca/Modelo]`, Coagulômetro `[Marca/Modelo]`, Microscópio Óptico Binocular, Homogeneizador hematológico e Estante nivelada de Westergren.

## 3. PROCEDIMENTO — HEMOGRAMA E CRITÉRIOS DE REVISÃO DE LÂMINA
1. Executar *Startup* e verificar *Background* (contagem de fundo aceitável próxima a zero) + processar Sangue Controle (3 níveis: Baixo, Normal e Alto).
2. Homogeneizar o tubo de EDTA por 3–5 min em homogeneizador mecânico (ou 10 inversões manuais suaves) e verificar ausência de coágulos antes da aspiração.
3. **Confeccionar, corar (Panótico filtrado / May-Grünwald-Giemsa) e ler lâmina (100 leucócitos + avaliação qualitativa de eritrócitos e plaquetas em objetiva de imersão 100x)** sempre que ocorrer:
   * Presença de qualquer *flag*/alarme morfológico ou alteração nos histogramas/dispersogramas;
   * $\text{Hb} < 10,0\text{ g/dL}$ ou $> 18,0\text{ g/dL}$ | $\text{VCM} < 75\text{ fL}$ ou $> 100\text{ fL}$ | $\text{RDW} > 16\%$ | $\text{CHCM} > 36,5\text{ g/dL}$;
   * $\text{Leucócitos} < 3.500/\mu\text{L}$ ou $> 13.000/\mu\text{L}$, ou fração `MID/MXD` $> 10\%$ (em contador de 3 partes);
   * $\text{Plaquetas} < 100.000/\mu\text{L}$ (ou $< 150.000/\mu\text{L}$ sem histórico anterior) ou $> 600.000/\mu\text{L}$;
   * Recém-nascidos, suspeita de arboviroses/dengue, doenças hematológicas ou solicitação médica expressa.

## 4. RESOLUÇÃO DE INTERFERENTES CRÍTICOS NA BANCADA
1. **Plaquetopenia ($< 100.000/\mu\text{L}$):**
   * Inspecionar o tubo com bastão de madeira para descartar microcoágulo (se houver coágulo → **rejeitar e recoletar**).
   * Varrer as bordas e a franja do esfregaço sanguíneo: se houver **agregados/grumos plaquetários ou satelitismo** (*pseudotrombocitopenia dependente de EDTA*), agitar em vórtex por 1–2 min ou solicitar nova coleta paralela em **tubo Azul de Citrato de Sódio 3,2%**, multiplicando o valor de plaquetas obtido no citrato pelo fator de correção **$1,1$**.
2. **Presença de Eritroblastos ($\ge 5$ eritroblastos / 100 leucócitos) em equipamentos sem canal NRBC:**
   * Corrigir a leucometria global pela fórmula:
     $$\text{Leucócitos Corrigidos} = \frac{\text{Leucócitos Contados} \times 100}{100 + \text{Eritroblastos em 100 leucócitos}}$$
3. **$\text{CHCM} > 36,5\text{ g/dL}$ e quebra da Regra dos 3:**
   * *Suspeita de Crioaglutinina:* Incubar o tubo de EDTA a **$37\text{ }^\circ\text{C}$ por 20 minutos** e reprocessar imediatamente.
   * *Lipemia acentuada:* Verificar turbidez plasmática e realizar correção isovolumétrica do plasma com diluente isotônico caso necessário.

## 5. NOMENCLATURA PADRONIZADA DE HEMATOSCOPIA (ICSH / PNCQ)
* Utilizar **"Linfócitos reativos"** para linfócitos estimulados benignos/virais.
* Diante de células blásticas suspeitas, relatar morfologicamente (*"Presença de X% de células imaturas de aspecto blástico — sugere-se avaliação clínica imediata e imunofenotipagem"*) e acionar protocolo de Valor Crítico (`POP-GER-003`).
* Sempre pesquisar e relatar **esquizócitos**, **drepanócitos**, **esferócitos**, **dacriócitos** e **hipersegmentação neutrofílica** quando presentes.

## 6. PROCEDIMENTO — COAGULAÇÃO (TP/INR E TTPa) E VHS
1. **VHS (Westergren):** Pipeta rigorosamente na vertical, bancada livre de vibração, temperatura $18\text{–}25\text{ }^\circ\text{C}$, leitura exata em **60 minutos** (em mm).
2. **TP/INR e TTPa:**
   * A cada novo lote de tromboplastina para TP, atualizar obrigatoriamente no equipamento o valor do **ISI** da bula e o **TP Médio Normal**.
   * Calcular $\text{INR} = (\text{TP Paciente} / \text{TP Normal})^{\text{ISI}}$.
   * Comunicar imediatamente como Valor Crítico qualquer **$\text{INR} > 4,5$**.

## 7. REFERÊNCIAS NORMATIVAS E TÉCNICAS
1. ANVISA. **RDC nº 978/2025**.
2. PALMER, L. et al. **ICSH recommendations for the standardization of nomenclature and grading of peripheral blood cell morphological features**. *Int J Lab Hematol*.
3. PNCQ / SBAC. **Consenso Brasileiro de Nomenclatura em Hematoscopia**.
