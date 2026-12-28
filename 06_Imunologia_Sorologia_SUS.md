# 06 — Imunologia, Sorologia do SUS, Pré-Natal e Imuno-Hematologia

> **Contexto Municipal:** Em laboratórios que atendem Centros de Saúde (UBS / Estratégia Saúde da Família), a bancada de imunologia é dominada por **ISTs (Sífilis, HIV, Hepatites B e C)**, **Rotina de Pré-Natal (Toxoplasmose, Rubéola, CMV, Beta-hCG, Tipagem ABO/Rh e Coombs Indireto)**, **Arboviroses (Dengue)** e **Provas Inflamatórias/Reumáticas (PCR, FR, ASLO)**.

---

## 1. Sífilis: Novos Fluxogramas do Ministério da Saúde e o Perigo do Efeito Prozona!

### Os Dois Tipos de Testes para Sífilis:
1. **Testes Treponêmicos (Específicos para anticorpos anti-*Treponema pallidum*):**
   * *Exemplos:* **Teste Rápido (TR) Imunocromatográfico**, **CMIA / Quimioluminescência**, **ELISA**, **FTA-Abs**, **TPHA**.
   * *Característica:* Positivam primeiro na sífilis primária e **permanecem REAGENTES pelo resto da vida em ~85% das pessoas mesmo após cura completa ("cicatriz sorológica")!** Por isso, **NÃO servem para monitorar resposta ao tratamento!**
2. **Testes Não Treponêmicos (Anticorpos anticardiolipina/reaginas):**
   * *Exemplo padrão:* **VDRL** (ou RPR) em lâmina com leitura de floculação ao microscópio (objetiva 10x).
   * *Característica:* Deve ser sempre **quantificado em diluições seriadas (1:2, 1:4, 1:8, 1:16, 1:32, 1:64, 1:128...)** até a última diluição reagente! Os títulos caem após tratamento eficaz com Penicilina Benzatina (espera-se queda de **2 diluições / 4 vezes**, ex.: de `1:32` para `1:8`, em 3 a 6 meses na sífilis recente).

### Fluxograma Clássico vs. Fluxograma Reverso (Manual Técnico MS):
* **Fluxograma Reverso (Hoje o mais usado no SUS devido aos Testes Rápidos na UBS e automação):**
  1. **1º Teste = Treponêmico (TR ou CMIA/ELISA):**
     * Se **Não Reagente:** Amostra negativa para sífilis (exceto janela imunológica muito recente — repetir se houver cancro duro!).
     * Se **Reagente:** Fazer obrigatoriamente **2º Teste = Não Treponêmico Quantitativo (VDRL)**!
  2. **Se Treponêmico (+) e VDRL (+):** Confirma sífilis (ou cicatriz sorológica em paciente já tratado documentadamente com títulos baixos estáveis, ex.: `1:2`).
  3. **Se Treponêmico (+) e VDRL (Não Reagente):** Fazer um **3º Teste Treponêmico de metodologia diferente do 1º** (ex.: FTA-Abs ou TPHA) para desempatar entre **cicatriz sorológica/sífilis muito precoce/tardia** (3º teste +) vs. **falso-positivo do 1º teste** (3º teste –)!

> **ARMADILHA CRÍTICA DE BANCADA NO VDRL — FENÔMENO PROZONA!**
> * Na **Sífilis Secundária** e em **Gestantes**, o título de anticorpos no soro puro pode ser tão absurdamente alto (ex.: `1:256` ou `1:512`) que o excesso de anticorpos impede a formação da malha de floculação no poço do **soro puro (não diluído)**!
> * Olhando só o soro puro, parece **VDRL NÃO REAGENTE**! Se você liberar negativo numa gestante com sífilis ativa, o bebê nasce com **Sífilis Congênita grave**!
> * **REGRA OBRIGATÓRIA DO MINISTÉRIO DA SAÚDE / PNCQ:** Todo VDRL (especialmente em gestantes ou pacientes com Teste Rápido positivo!) **DEVE SER TESTADO NO SORO PURO E, NO MÍNIMO, NA DILUIÇÃO 1:8** simultaneamente na triagem! Se floculou na `1:8`, continue diluindo (`1:16`, `1:32`, `1:64`...) até negativar!

![Mapa Prático de Diluição Seriada do VDRL e Fenômeno Prozona](assets/tecnicas/vdrl_diluicao_prozona.svg)

---

## 2. HIV e Hepatites Virais (B e C)

### A. HIV (Portaria MS nº 29/2013 e Atualizações)
* **Nunca se confirma diagnóstico de HIV com um único teste isolado!**
* Na rotina laboratorial (imunoensaio de **4ª geração**, que detecta simultaneamente **Antígeno p24 + Anticorpos Anti-HIV 1 e 2**, reduzindo a janela imunológica para ~15 a 18 dias):
  * **Amostra Não Reagente:** Libera resultado negativo (com ressalva de janela imunológica de 30 dias se houve exposição recente).
  * **Amostra Reagente ou Indeterminada no Imunoensaio:** Exige etapa complementar (**Carga Viral HIV-RNA** na rede SUS / LACEN ou Western Blot/Imunoblot rápido) + **solicitação de 2ª amostra** para descartar troca pré-analítica!
* Nos **Testes Rápidos (TR1 + TR2 de fabricantes diferentes)** na atenção básica: diagnóstico só fecha com **TR1 Reagente + TR2 Reagente** (discordância exige coleta venosa para fluxo laboratorial).

### B. Hepatite B — Tabela Definitiva de Interpretação Sorológica

| HBsAg | Anti-HBc Total | Anti-HBc IgM | Anti-HBs | Interpretação Clínica |
| :---: | :---: | :---: | :---: | :--- |
| **–** | **–** | **–** | **–** | **Susceptível** (nunca teve contato e não está imunizado → encaminhar p/ vacina na UBS!). |
| **–** | **–** | **–** | **+ ($\ge 10\text{ mUI/mL}$)** | **Imunizado por VACINA!** *(A vacina só tem o antígeno de superfície HBs recombinante, por isso o Anti-HBc é negativo!)* |
| **–** | **+** | **–** | **+** | **Imune após infecção natural curada** no passado. |
| **+** | **+** | **+** | **–** | **Hepatite B AGUDA!** |
| **+** | **+** | **–** | **–** | **Hepatite B CRÔNICA** (se HBsAg persistir $> 6$ meses). |

### C. Hepatite C
* **Anti-HCV Reagente** (TR, ELISA ou CMIA) indica **contato prévio ou infecção ativa** (não diferencia quem curou espontaneamente/tratou de quem tem vírus ativo!). Todo paciente Anti-HCV (+) precisa realizar **Carga Viral (HCV-RNA quantitativo)** na rede SUS para confirmar viremia ativa.

---

## 3. Pré-Natal: Toxoplasmose, Beta-hCG e Tipagem Sanguínea

### A. Toxoplasmose na Gestante (A Maior Fonte de Ansiedade no Pré-Natal!)
* **IgG (–) e IgM (–):** Gestante **susceptível**! Maior risco de adquirir na gestação → deve repetir a sorologia a cada 1–2 meses durante toda a gravidez e receber orientações preventivas (não comer carne malpassada, lavar vegetais, higienizar mãos após mexer com terra/areia de gatos).
* **IgG (+) e IgM (–) no 1º trimestre:** **Imunidade prévia (infecção antiga)** — feto protegido (exceto imunossupressão grave).
* **IgG (–) e IgM (+):** Pode ser **infecção agudíssima inicial** (antes da soroconversão do IgG) OU **IgM falso-positivo**! Repetir sorologia em **2 semanas**: se IgG positivar, confirma soroconversão aguda; se IgG continuar negativo, era IgM falso-positivo!
* **IgG (+) e IgM (+) no 1º trimestre (< 16 semanas):**
  * *Por que cuidado?* Os ensaios modernos ultrasensíveis detectam **IgM residual de Toxoplasmose por até 1 a 2 ANOS** após a infecção! Ou seja, IgM (+) não prova que a infecção ocorreu na gravidez!
  * **Exame decisivo (na mesma amostra, se colhida até 16 semanas de gestação):** **Teste de Avidez de IgG para Toxoplasmose!**
    * **ALTA Avidez de IgG (colhida $< 16$ semanas):** Indica que a infecção ocorreu há **mais de 4 meses** (antes da concepção!) → tranquiliza a equipe! *(Cuidado: alta avidez colhida no 3º trimestre NÃO descarta infecção adquirida no 1º trimestre!)*
    * **BAIXA Avidez de IgG:** Sugere fortemente **infecção recente/aguda** (no protocolo do SUS, a gestante geralmente já inicia Espiramicina imediatamente enquanto aguarda a avidez!).

### B. Beta-hCG (Qualitativo / Quantitativo)
* **Efeito Gancho (*Hook Effect*) nos Testes Rápidos em Cassete (Urina ou Soro):** Entre a **8ª e a 12ª semana de gestação** (ou em mola hidatiforme / gravidez gemelar), o Beta-hCG passa de $100.000\text{ a }500.000\text{ mUI/mL}$. Em cassetes imunocromatográficos, o excesso absurdo de hormônio satura separadamente os anticorpos móveis e fixos e pode dar **linha fraca ou FALSO NEGATIVO** em mulher visivelmente grávida! Se suspeitar, **dilua a urina/soro 1:10 em salina** e repita o cassete: a linha fica fortíssima na hora!

---

## 4. Dengue na Atenção Básica: Qual Exame Fazer em Cada Dia de Sintoma?

O **Dia 1 (D1)** é sempre o **primeiro dia de febre**! Escolher o teste errado para o dia de doença gera falso-negativo:
* **Do 1º ao 5º dia de sintomas (D1 a D5 — Fase Virêmica):**
  * Fazer **Antígeno NS1** (Teste Rápido ou ELISA) — *Alta sensibilidade nos primeiros 3–5 dias! (Nota: na dengue secundária, o NS1 pode negativar um pouco mais cedo, por volta do D4).*
  * *(Acompanhar sempre com **Hemograma seriado**: hematócrito subindo + plaquetas caindo!).*
* **A partir do 6º dia de sintomas ($\ge$ D6 — Fase Sorológica):**
  * Fazer **Sorologia Dengue IgM / IgG**! *(Fazer Dengue IgM no 2º dia de febre quase sempre dá FALSO NEGATIVO porque ainda não houve tempo de produzir IgM!).*

---

## 5. Imuno-Hematologia Básica: Tipagem ABO/RhD e Coombs Indireto

### A. Tipagem ABO (Prova Direta + Prova Reversa) e Fator Rh (D)
* **Prova Direta (Hemácias lavadas do paciente + Soros comerciais Anti-A, Anti-B, Anti-AB):**
  * Aglutinou só Anti-A = **Grupo A** | Só Anti-B = **Grupo B** | Ambos = **Grupo AB** | Nenhum = **Grupo O**.
* **Prova Reversa (Soro/Plasma do paciente + Hemácias conhecidas $A_1$ e $B$):** Confirma obrigatoriamente a direta em adultos (ex.: Grupo A tem anticorpo natural Anti-B no soro, aglutinando hemácias B; Grupo O aglutina $A_1$ e $B$). *(Em recém-nascidos $< 4\text{–}6$ meses não se faz reversa porque o bebê ainda não produz suas próprias isoaglutininas).*
* **Fator RhD + Controle de Rh OBRIGATÓRIO:**
  * Sempre pingar um tubo paralelo de **Controle Rh** (meio proteico sem anticorpo Anti-D, ou salina se reagente monoclonal IgM/IgG conforme bula). Se o **Controle Rh também aglutinar**, o paciente tem autoanticorpos/rouleaux cobrindo a hemácia (falso Rh positivo!) → lavar as hemácias 3x com salina morna!
  * **Pesquisa de D Fraco (Antigo "$D^u$"):** Quando o Anti-D direto em temperatura ambiente dá **negativo** em **doadores de sangue ou recém-nascidos filhos de mãe Rh negativo**, incuba-se a 37 °C + lavagem 3x + Soro de Coombs (AGH). Em **gestantes/receptores**, siga estritamente a bula e diretriz hemoterápica (muitas variantes de D parcial/fraco na gestante são tratadas na obstetrícia como **RhD negativo** para receber imunoglobulina anti-D preventiva — libere nota clara se D fraco positivo!).

### B. Coombs Indireto (Pesquisa de Anticorpos Irregulares — PAI) na Gestante Rh Negativo
* Avalia se a **mãe RhD Negativo** já produziu anticorpos IgG (ex.: Anti-D) no seu **soro** capazes de atravessar a placenta e causar **Doença Hemolítica Perinatal (Eritroblastose Fetal)**!
* *Cuidado na anamnese:* Pergunte se a gestante recebeu **vacina/imunoglobulina RhoGAM (Matergam / Anti-D)** nas últimas semanas (ex.: na 28ª semana ou após sangramento)! A imunoglobulina passiva positivará o Coombs Indireto em títulos baixos (até `1:4`) sem significar aloimunização materna ativa!
