# 02 — Bioquímica Clínica na Rotina da Atenção Básica

> **Foco:** Como operar a bancada de bioquímica (equipamento automático compacto ou semiautomático), evitar armadilhas analíticas e validar os perfis clínicos mais pedidos no Centro de Saúde Municipal (Hiperdia, Pré-Natal, Saúde do Idoso, Check-up clínico).

---

## 1. Fundamentos de Bancada (Automação Compacta e Semiautomação)

Em laboratórios pequenos, é comum encontrar um **analisador automático de bancada** (ex.: Mindray BS-120/200, Wiener CM 200/250, Labtest Labmax, BioSystems A15/A25) e/ou um **fotômetro semiautomático de fluxo contínuo** (Bioplus, Mindray BA-88A) + analisador de íons seletivos (ISE para $Na^+$, $K^+$, $Cl^-$, $Ca^{2+}$ iônico).

### Tipos de Reação que Você Precisa Dominar:
1. **Ponto Final (Colorimétrica / Enzimática Ponto Final):**
   * *Exemplos:* Glicose, Colesterol Total, HDL, Triglicérides, Ácido Úrico, Proteínas Totais, Albumina, Cálcio Arsenazo/CPC, Bilirrubinas.
   * *Como funciona:* A intensidade da cor final formada após incubação é proporcional à concentração. Usa **Branco de Reagente** e **Padrão/Calibrador**.
   * *Cuidado:* Lipemia e hemólise somam absorbância espúria nos métodos monocromáticos (em analisadores bicromáticos isso é parcialmente corrigido, mas lipemia leitosa exige branco de amostra ou diluição/ recoleta).
2. **Cinética de Tempo Fixo (Dois Pontos):**
   * *Exemplo clássico:* **Creatinina Jaffé alcalino picrato** (lê absorbância em $T_1 = 30\text{ s}$ e $T_2 = 90\text{ s}$).
   * *Cuidado com Creatinina Jaffé:* Temperatura da cubeta oscila muito o resultado! Além disso, **corpos cetônicos (cetoacidose diabética), glicose muito alta, cefalosporinas e bilirrubina alta (icterícia)** sofrem interferência no Jaffé tradicional (bilirrubina alta pode dar creatinina falsamente baixa se não for Jaffé compensado/enzimático!).
3. **Cinética Contínua UV (340 nm — Consumo ou Formação de NADH/NADPH):**
   * *Exemplos:* **TGO (AST), TGP (ALT), Ureia UV, LDH, CK, GGT** (GGT usa 405 nm p-nitroanilina, mas também é cinética contínua).
   * *ARMADILHA MORTAL DE BANCADA (Depleção de Substrato):* Se um paciente com **hepatite viral aguda ou dengue grave** tiver **TGO/TGP de 2.500 U/L**, toda a coenzima NADH do reagente é consumida nos primeiros segundos de incubação (antes mesmo da janela de leitura do aparelho!).
     * No **semiautomático** (ou automático mal configurado), a variação de absorbância ($\Delta A/\text{min}$) durante a leitura parece **zero ou negativa**, e o aparelho pode soltar um resultado absurdo como **TGP = 4 U/L ou 12 U/L** em um paciente ictérico!
     * **Como reconhecer:** Absorbância inicial muito baixa (< 0,700 ou < 0,800 em 340 nm nas reações decrescentes como AST/ALT/Ureia UV) ou alerta de linearidade/`SUBSTRATE DEPLETION`.
     * **Solução:** **Diluir o soro 1:5 ou 1:10 com Salina Fisiológica (NaCl 0,9%)** e multiplicar o resultado pelo fator de diluição!

### Regra Prática de Diluição na Bancada:
$$\text{Fator de Diluição} = \frac{\text{Volume Total (Amostra + Diluente)}}{\text{Volume da Amostra}}$$
* **Diluição 1:2** → $100\text{ }\mu\text{L}$ soro + $100\text{ }\mu\text{L}$ salina 0,9% → Multiplicar resultado por **2**.
* **Diluição 1:5** → $50\text{ }\mu\text{L}$ soro + $200\text{ }\mu\text{L}$ salina 0,9% → Multiplicar resultado por **5**.
* **Diluição 1:10** → $50\text{ }\mu\text{L}$ soro + $450\text{ }\mu\text{L}$ salina 0,9% → Multiplicar resultado por **10**.
* *Sempre verifique na bula o **Limite de Linearidade** de cada kit (ex.: Glicose linear até 500 mg/dL; Triglicérides linear até 800 ou 1.000 mg/dL; TGP linear até 350 ou 400 U/L).* Acima da linearidade, **nunca libere sem diluir!**

---

## 2. Perfil Glicêmico e Diabetes Mellitus (Diretrizes SBD Atuais)

### A. Consumo *in vitro* de Glicose (Glicólise)
No tubo sem fluoreto (tubo seco/gel não centrifugado), as hemácias e leucócitos consomem **5% a 7% da glicose por hora** em temperatura ambiente (e muito mais se houver leucocitose ou calor)!
* Se coletar no tubo de soro (gel), **centrifugue em até 30–45 minutos** para o gel isolar o soro das células! Se a coleta vier de posto distante sem centrifugação local, exija **tubo cinza (Fluoreto + EDTA)**.

### B. Critérios Diagnósticos — Adultos Não Gestantes (SBD)

| Categoria | Glicemia de Jejum (8h) | TOTG 75g — 1 hora *(Novo!)* | TOTG 75g — 2 horas | HbA1c (Hemoglobina Glicada) |
| :--- | :---: | :---: | :---: | :---: |
| **Normoglicemia** | $< 100\text{ mg/dL}$ | $< 155\text{ mg/dL}$ | $< 140\text{ mg/dL}$ | $< 5,7\%$ |
| **Pré-Diabetes** | $100\text{ a }125\text{ mg/dL}$ | $155\text{ a }208\text{ mg/dL}$ | $140\text{ a }199\text{ mg/dL}$ | $5,7\%\text{ a }6,4\%$ |
| **Diabetes Mellitus** | $\ge 126\text{ mg/dL}$* | $\ge 209\text{ mg/dL}$ | $\ge 200\text{ mg/dL}$ | $\ge 6,5\%$* |

*\*Na ausência de sintomas francos de hiperglicemia (glicemia casual $\ge 200\text{ mg/dL}$ + poliúria, polidipsia, perda ponderal), o diagnóstico exige confirmação com uma segunda medida (no mesmo exame em nova amostra ou dois testes distintos alterados na mesma amostra, ex.: Glicemia de Jejum $\ge 126$ + HbA1c $\ge 6,5\%$)._

### C. Critérios Diagnósticos na Gestação (Pré-Natal SUS / SBD / OMS)
* **1º Trimestre (Glicemia de Jejum na 1ª consulta):**
  * $< 92\text{ mg/dL}$: Normal (fazer TOTG 75g entre 24 e 28 semanas).
  * **$92\text{ a }125\text{ mg/dL}$**: Já fecha diagnóstico de **Diabetes Mellitus Gestacional (DMG)**! *(Atenção: não mande fazer sobrecarga com 75g de dextrosol se a glicemia de jejum de uma gestante já deu $\ge 126\text{ mg/dL}$ na triagem! Se você fizer glicemia capilar ou dosagem basal antes de dar o dextrosol e já der $\ge 126\text{ mg/dL}$, suspenda a ingestão da glicose e comunique o médico para evitar hiperglicemia aguda desnecessária na gestante — verifique o protocolo local do serviço!)*
  * **$\ge 126\text{ mg/dL}$**: Diabetes Mellitus prévio diagnosticado na gestação (*overt diabetes*).
* **24ª a 28ª Semana — TOTG 75g (basta 1 ponto igual ou acima para DMG):**
  * **Jejum:** $92\text{ a }125\text{ mg/dL}$
  * **1 hora:** $\ge 180\text{ mg/dL}$
  * **2 horas:** $153\text{ a }199\text{ mg/dL}$

### D. Coerência Glicemia x HbA1c e Interferentes da HbA1c
Use a fórmula da **Glicemia Média Estimada (GME)** da ADA/SBD para checar se o resultado da HbA1c faz sentido com as glicemias do paciente:
$$\text{GME (mg/dL)} = (28,7 \times \text{HbA1c}) - 46,7$$
* HbA1c **5,0%** ≈ média de $97\text{ mg/dL}$
* HbA1c **6,0%** ≈ média de $126\text{ mg/dL}$
* HbA1c **7,0%** ≈ média de $154\text{ mg/dL}$ *(meta geral do diabético adulto)*
* HbA1c **8,0%** ≈ média de $183\text{ mg/dL}$
* HbA1c **10,0%** ≈ média de $240\text{ mg/dL}$
* **Quando a HbA1c mente?** Condições que encurtam a meia-vida das hemácias (**anemia hemolítica, traço/doença falciforme, sangramento agudo, hemólise, esplenomegalia, gravidez avançada, eritropoetina**) dão **HbA1c falsamente BAIXA** (alternativa: **Frutosamina**). Já **anemia ferropriva grave não tratada** e esplenectomia podem elevar discretamente a HbA1c; métodos imunoturbidimétricos sofrem menos interferência de variantes de hemoglobina (HbS, HbC) do que colunas antigas de troca iônica, mas método certificado pelo **NGSP** é obrigatório!

---

## 3. Perfil Lipídico Atualizado

### Fórmulas de Bancada:
1. **Colesterol Não-HDL (sempre liberar!):**
   $$\text{Não-HDL} = \text{Colesterol Total} - \text{HDL-C}$$
2. **Fórmula de Martin/Hopkins (Padrão Atual Recomendado):**
   $$\text{LDL-C} = \text{Colesterol Total} - \text{HDL-C} - \left(\frac{\text{Triglicérides}}{f_{\text{ajustável}}}\right)$$
   *Onde $f_{\text{ajustável}}$ vem da tabela oficial de 180 células de Martin/Hopkins cruzando Triglicérides e Não-HDL (a maioria dos LIS atuais já traz a tabela embutida; se TG > 400 mg/dL, recomenda-se dosagem direta de LDL-C ou fórmula estendida/Sampson, não aplicando Friedewald).*
3. **Fórmula de Friedewald (Legado — caso o sistema do município ainda use):**
   $$\text{LDL-C} = \text{CT} - \text{HDL-C} - \left(\frac{\text{TG}}{5}\right) \quad \text{(PROIBIDO usar se TG > 400 mg/dL!)}$$
4. **Checagem rápida de consistência antes de liberar:**
   * A soma $\text{HDL} + \text{LDL} + \text{VLDL}$ nunca pode ultrapassar o Colesterol Total!
   * Se **LDL calculado der negativo ou muito próximo de zero** (comum quando TG é muito alto e CT é baixo), **não libere número negativo** — faça LDL direto ou solte nota técnica ("Cálculo de LDL-C inviabilizado pela hipertrigliceridemia acentuada").
   * **Alerta de Pancreatite Aguda:** **Triglicérides > 500 mg/dL** (especialmente **$\ge 880\text{ a }1.000\text{ mg/dL}$**) tem risco de pancreatite aguda → confira o aspecto do soro (deve estar **turvo/leitoso/xantocrômico**! Se o aparelho soltou TG = 1.100 mg/dL e o soro está **límpido como água**, houve erro analítico/bolha/contaminação de cubeta!).

### Valores Referenciais Adultos (> 20 anos — Consenso Brasileiro):
* **Colesterol Total:** Desejável $< 190\text{ mg/dL}$ (com ou sem jejum)
* **HDL-C:** Desejável $> 40\text{ mg/dL}$
* **Triglicérides:** Desejável **$< 150\text{ mg/dL}$ (com jejum)** | **$< 175\text{ mg/dL}$ (sem jejum)**
* **LDL-C e Não-HDL:** Variam conforme categoria de risco cardiovascular avaliada pelo médico:
  * Baixo risco: $\text{LDL} < 130$ | $\text{Não-HDL} < 160\text{ mg/dL}$
  * Risco intermediário: $\text{LDL} < 100$ | $\text{Não-HDL} < 130\text{ mg/dL}$
  * Alto risco (ex.: maioria dos diabéticos): $\text{LDL} < 70$ | $\text{Não-HDL} < 100\text{ mg/dL}$
  * Muito alto risco (pós-infarto/AVC): $\text{LDL} < 50$ | $\text{Não-HDL} < 80\text{ mg/dL}$

---

## 4. Função Renal: Creatinina, Ureia, CKD-EPI 2021 e Albuminúria (RAC)

* **Equação CKD-EPI 2021 (Sem Raça — Adultos $\ge 18$ anos):**
  $$\text{TFGe} = 142 \times \min\left(\frac{\text{Cr}}{\kappa}, 1\right)^{\alpha} \times \max\left(\frac{\text{Cr}}{\kappa}, 1\right)^{-1,200} \times 0,9938^{\text{Idade}} \times (1,012\text{ se mulher})$$
  *Onde $\kappa = 0,7$ (mulher) ou $0,9$ (homem); $\alpha = -0,241$ (mulher) ou $-0,302$ (homem); $\text{Cr}$ em mg/dL.*
  *(Em crianças $< 18$ anos, não se usa CKD-EPI! Usa-se a fórmula de **Schwartz bedside**: $\text{TFGe} = 0,413 \times \text{Estatura (cm)} / \text{Cr}$, só calculável se houver a altura medida).*

### Estágios de TFGe (KDIGO / SBN) para Interpretação:
* **G1:** $\ge 90\text{ mL/min/1,73 m}^2$ (Normal ou elevada)
* **G2:** $60\text{ a }89$ (Discretamente reduzida)
* **G3a:** $45\text{ a }59$ | **G3b:** $30\text{ a }44$ *(Abaixo de 60 por > 3 meses já define Doença Renal Crônica!)*
* **G4:** $15\text{ a }29$ (Gravemente reduzida — encaminhamento ao nefrologista)
* **G5:** $< 15$ (Falência renal)

### Razão Albumina/Creatinina na Urina Isolada (RAC):
* **A1 (Normal a levemente aumentada):** $< 30\text{ mg/g}$ de creatinina
* **A2 (Moderadamente aumentada — antiga "microalbuminúria"):** $30\text{ a }300\text{ mg/g}$
* **A3 (Acentuadamente aumentada — antiga "macroalbuminúria"):** $> 300\text{ mg/g}$

### Coerência Ureia x Creatinina na Bancada:
* Normalmente a relação $\text{Ureia} / \text{Creatinina}$ fica entre **20 e 40** (ex.: Ureia 30 mg/dL e Creatinina 0,9 mg/dL).
* **Ureia alta (ex.: 95 mg/dL) com Creatinina quase normal (1,2 mg/dL):** Comum em **desidratação em idosos**, uso de diuréticos, dieta hiperproteica, corticoide ou sangramento digestivo alto (sangue digerido vira ureia!).
* **Creatinina muito baixa (0,3–0,4 mg/dL):** Comum em **gestantes** (hiperfiltração fisiológica — em gestante, uma creatinina de 0,9 ou 1,0 mg/dL já pode indicar perda renal/pré-eclâmpsia!), crianças pequenas e idosos acamados sarcopênicos (pouca massa muscular).

---

## 5. Função e Lesão Hepática + Outros Exames Frequentes da UBS

| Padrão Clínico | Exames Alterados | Causas Comuns no Centro de Saúde |
| :--- | :--- | :--- |
| **Lesão Hepatocelular** | **TGO (AST) e TGP (ALT)** elevadas | **TGP > TGO:** Esteatose hepática metabólica (MASLD), hepatites virais (A, B, C), medicamentos (paracetamol, estatinas, tuberculostáticos RIPE!), **Dengue**.<br>**TGO > TGP (relação $\ge 2:1$ com GGT alta):** Hepatopatia alcoólica ou cirrose avançada. |
| **Padrão Colestático / Canalicular** | **Fosfatase Alcalina (FA) e GGT** elevadas (+ Bilirrubina Direta) | Cálculo biliar (coledocolitíase), colestase medicamentosa. *Nota: FA alta com GGT normal vem do **osso** (crescimento infantil/adolescente, fratura, doença óssea) ou da **placenta (3º trimestre de gestação)**!* |
| **Hiperbilirrubinemia Indireta Isolada** | **Bilirrubina Total 1,5–3,5 mg/dL** às custas de **Indireta**, com TGO/TGP/FA/Hemograma normais | **Síndrome de Gilbert** (muito comum, benigna, piora no jejum prolongado!) ou **Anemia Hemolítica** (checar Reticulócitos, LDH alto e VCM/esfregaço!). |
| **Eletrólitos ($Na^+, K^+$)** | $K^+ > 5,5\text{ mEq/L}$ | Na UBS: DRC + uso de **Losartana / Enalapril / Espironolactona**. **Sempre descartar antes pseudo-hipercalemia:** hemólise na coleta, contaminação por EDTA ($Ca^{2+}$ cai a zero!), demora para centrifugar ou trombocitose/leucocitose extrema! |
| **Ácido Úrico** | $> 7,0\text{ mg/dL}$ (H) / $> 6,0\text{ mg/dL}$ (M) | Gota, síndrome metabólica, uso de hidroclorotiazida, insuficiência renal. Em **gestantes hipertensas**, elevação súbita de ácido úrico (> 5,5–6,0 mg/dL) é sinal de alerta para **pré-eclâmpsia**! |
