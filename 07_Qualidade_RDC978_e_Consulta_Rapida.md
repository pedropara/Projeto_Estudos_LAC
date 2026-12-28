# 07 — Gestão da Qualidade, RDC 978/2025, Biossegurança e Consulta Rápida de Bancada

> **Seu Escudo Técnico e Legal:** Como farmacêutico em laboratório pequeno municipal, você é a referência técnica diante da Vigilância Sanitária (VISA), do CRF e da equipe médica do Centro de Saúde. Este módulo reúne tudo o que protege a qualidade do seu laudo e a segurança do paciente.

---

## 1. Conformidade Legal: O Que a RDC ANVISA nº 978/2025 Exige do Seu Laboratório

A **RDC nº 978, de 6 de junho de 2025** (que substituiu e revogou a RDC 786/2023 e a antiga RDC 302/2005) classifica o laboratório clínico completo como **Serviço Tipo III**.

### Checklist dos 10 Pontos Mais Cobrados pela Vigilância Sanitária (VISA):
1. **Alvará Sanitário vigente + Regularidade no CRF** (Certidão de Regularidade Técnica com RT e substituto legalmente habilitado cobrindo todo o horário de funcionamento).
2. **POPs (Procedimentos Operacionais Padrão) acessíveis na bancada:** Não basta estarem trancados no armário! Precisam cobrir recepção, coleta, rejeição, centrifugação, cada exame realizado, limpeza/desinfecção, CIQ/CEQ e comunicação de valores críticos.
3. **Instruções Escritas (Bulas) vigentes de todos os kits diagnósticos:** Mantidas em pasta física ou eletrônica acessível aos analistas.
4. **Registros Diários de Temperatura (com faixa de aceitação e ação corretiva se sair da faixa!):**
   * Geladeiras de reagentes/amostras: **$2\text{ }^\circ\text{C a }8\text{ }^\circ\text{C}$**
   * Freezer (soros/calibradores congelados): **$\le -15\text{ }^\circ\text{C}$ ou $\le -20\text{ }^\circ\text{C}$** (conforme bula)
   * Estufa bacteriológica: **$35 \pm 1\text{ }^\circ\text{C}$** (ou $35\text{ a }37\text{ }^\circ\text{C}$)
   * Banho-maria: **$37 \pm 1\text{ }^\circ\text{C}$**
   * Temperatura ambiente da área técnica climatizada: geralmente **$18\text{ }^\circ\text{C a }25\text{ }^\circ\text{C}$** (crítico para analisadores bioquímicos, hematológicos e testes rápidos!).
5. **Rastreabilidade de Reagentes Abertos e Alíquotas:** Todo frasco aberto ou solução preparada (ex.: corantes filtrados, salina, controles reconstituídos) deve ter etiqueta com: **Nome do produto + Lote + Data de abertura/preparo + Nova validade pós-abertura + Rubrica**. **ZERO reagente vencido na geladeira** (se venceu e aguarda descarte, segregar em caixa fechada identificada *"MATERIAL VENCIDO PARA DESCARTE — PROIBIDO USO"* fora da área analítica!).
6. **Manutenção Preventiva e Calibração de Equipamentos:** Cronograma anual e certificados de calibração (pipetas automáticas, termômetros, centrífugas, balanças, autoclaves) + planilha de manutenção diária/semanal dos analisadores.
7. **Contrato Formal com Laboratório de Apoio (Terceirização):** Se o laboratório municipal envia hormônios, vitaminas ou culturas especiais para um laboratório de apoio, a RDC 978/2025 exige contrato formal, comprovação da licença sanitária e CEQ do apoio, e **identificação clara no laudo final de qual laboratório executou a análise**.
8. **Controle Interno da Qualidade (CIQ) diário** com registros de aceitação/rejeição e tratativa documentada das falhas.
9. **Controle Externo da Qualidade (CEQ / Ensaio de Proficiência):** Participação contínua (ex.: PNCQ, Controllab) para todos os exames contemplados (e avaliação alternativa documentada — ex.: comparação interlaboratorial ou repetição cega — para exames raros sem provedor de CEQ).
10. **Requisitos Obrigatórios do Laudo (Fase Pós-Analítica):** Identificação completa do serviço (CNES, RT e CRF), dois identificadores do paciente, data/hora da coleta e da liberação, tipo de amostra/matriz, **método analítico utilizado**, valores de referência adequados a sexo/faixa etária/gestação, assinatura do profissional habilitado e notas técnicas pertinentes (jejum, interferentes, BrCAST).

---

## 2. Controle Interno da Qualidade (CIQ) e Regras de Westgard Descomplicadas

**Regra de Ouro:** Nunca solte um único paciente de Bioquímica, Hematologia ou Coagulação pela manhã antes de passar e aprovar o **Controle Interno**!

### Gráfico de Levey-Jennings e as 5 Regras Essenciais para Laboratório Pequeno:

* **Média ($\bar{x}$) e Desvio-Padrão ($s$ ou DP):** No início de um lote novo de controle, use a média/DP da bula provisoriamente até acumular $\ge 20$ dosagens em dias diferentes para calcular a **sua própria média e DP do laboratório** (a faixa da bula costuma ser larga demais!).

| Regra | O Que Aconteceu no Gráfico | Tipo de Erro | Conduta Prática |
| :---: | :--- | :---: | :--- |
| **$1_{2s}$** | **1 ponto** caiu entre $+2s$ e $+3s$ (ou entre $-2s$ e $-3s$) | **ALERTA (Aviso)** | **Não rejeita a corrida sozinho** se o outro nível (ex.: Patológico) estiver ótimo e os dias anteriores normais. Fique atento na próxima rotina! |
| **$1_{3s}$** | **1 ponto** ultrapassou $+3s$ ou $-3s$ | **REJEIÇÃO — Erro Aleatório** *(ou sistemático grave)* | **TRAVAR A BANCADA!** Não liberar pacientes daquele analito até corrigir. |
| **$2_{2s}$** | **2 pontos seguidos** do mesmo controle (ou Nível 1 e Nível 2 no mesmo dia) passaram de $+2s$ pro **mesmo lado** (ambos altos ou ambos baixos) | **REJEIÇÃO — Erro Sistemático** | **TRAVAR A BANCADA!** Indica desvio de calibração, reagente degradado ou temperatura alterada. |
| **$R_{4s}$** | No mesmo dia, um nível passou de $+2s$ e o outro passou de $-2s$ (diferença $\ge 4s$ entre eles) | **REJEIÇÃO — Erro Aleatório** | **TRAVAR A BANCADA!** Geralmente erro de pipetagem, bolha, cubeta suja ou troca dos frascos de controle! |
| **$4_{1s}$** *(ou $10_x$)* | **4 pontos seguidos** além de $1s$ (ou 10 seguidos do mesmo lado da média) | **Tendência Sistemática** | Planejar **recalibração / troca de reagente / limpeza óptica** antes que estoure $2_{2s}$ ou $1_{3s}$! |

### Roteiro de 5 Passos Quando o Controle "Sai Fora" pela Manhã:
> **O que NÃO fazer:** Ficar passando o mesmo tubinho de controle 4 vezes seguidas até que por sorte ele caia em $1,9s$ e fingir que resolveu!

1. **Passo 1 — Olhe o Controle:** O soro controle liofilizado foi reconstituído há quantos dias? Ficou fora da geladeira? Evaporou na cubeta aberta (evaporação concentra e sobe todos os analitos!)? Foi reconstituído com água destilada/deionizada grau reagente usando **pipeta calibrada**? → *Teste uma alíquota nova recém-descongelada do controle antes de mexer na calibração!*
2. **Passo 2 — Olhe o Equipamento:** Há bolha na seringa/agulha? Agulha parcialmente obstruída por fibrina? Lâmpada do fotômetro fraca? Banho de reação a 37 °C? Lavagem de cubetas funcionando?
3. **Passo 3 — Olhe o Reagente:** Está turvo, com precipitado ou no "fundinho" do frasco (efeito borda/evaporação)? Mudou de lote sem recalibrar?
4. **Passo 4 — Recalibre (Apenas após garantir que o controle e o reagente estão íntegros!):** Recalibrar o aparelho usando um reagente estragado ou calibrador evaporado **estraga toda a rotina**! Só recalibre com calibrador íntegro e reagente bom, e em seguida passe o Controle Interno para validar a nova calibração.
5. **Passo 5 — Registre!** Anote no caderno/sistema de CIQ: *"Controle Nível 1 Glicose deu 132 mg/dL (> +3DP). Verificado reagente R1 no fim do frasco. Trocado frasco R1 do mesmo lote, repetido CIQ = 96 mg/dL (aprovado). Rotina liberada."* (A Vigilância Sanitária ama ver registro real de ação corretiva!).

---

## 3. Biossegurança Prática e Gerenciamento de Resíduos (NR-32 e RDC 222/2018)

### A. Desinfetantes de Bancada (Preparo e Uso Correto)
* **Hipoclorito de Sódio:**
  * **1% de cloro ativo** (diluir água sanitária comercial 2,0–2,5% na proporção ~1:1 com água, ou hipoclorito concentrado conforme teor): para **derramamento de sangue, escarro, fezes, urina com sangue** (cobrir o derramamento com papel-toalha, jogar hipoclorito 1% por cima, aguardar **10 a 15 min**, recolher com pinça/pá e limpar). *Corrói inox — remover resíduo de metais depois com pano úmido e álcool 70%!*
  * **0,1% a 0,5%:** Desinfecção diária de superfícies não metálicas e descarte líquido conforme POP local.
  * *Atenção:* Soluções diluídas de hipoclorito perdem cloro rápido com a luz — guardar em **frasco opaco** identificado e renovar diariamente/semanalmente conforme validação!
* **Álcool Etílico 70% (p/p ou INPM):** Superfícies metálicas, bancadas limpas, carcaças externas de equipamentos e centrífugas (aplicar com fricção e deixar secar naturalmente).

### B. Segregação de Resíduos (RDC 222/2018)
* **Grupo A1 (Risco Biológico Alto — Culturas e Estoques de Microrganismos da Microbiologia!):** Placas de Petri semeadas, tubos de cultura positiva. **OBRIGATÓRIO tratamento prévio (autoclavagem no próprio laboratório ou envio acondicionado para tratamento licenciado específico de A1)** — nunca jogar placa de cultura positiva em lixo comum ou mesmo misturada sem segregação A1! *(Saco branco leitoso / vermelho conforme norma estadual/municipal de A1).*
* **Grupo A4:** Tubos com coágulo/soro sem cultura, swabs, luvas contaminadas, tiras de urina, potes de urina/fezes *(Saco branco leitoso com símbolo infectante, preenchido até 2/3)*.
* **Grupo B (Químico):** Reagentes tóxicos (ex.: azida sódica, cianetos de lisantes antigos, xilol, corantes concentrados/álcool-ácido, medicamentos/kits vencidos perigosos).
* **Grupo D (Comum/Reciclável):** Papel-toalha de secagem de mãos limpas, caixas de papelão externas dos kits, embalagens limpas de seringas *(Saco preto/azul)*.
* **Grupo E (Perfurocortantes):** Agulhas (**NUNCA REENCAPAR AGULHAS!**), escalpes, lancetas, lâminas e lamínulas de microscopia, tubos de vidro quebrados → Caixa rígida amarela (Descarpack) montada corretamente em suporte fixo, **fechada e trocada impreterivelmente ao atingir a linha tracejada (2/3 da capacidade / 5 cm abaixo do bocal)**!

### C. Acidente com Perfurocortante ou Respingo em Mucosa — O Que Fazer nos Primeiros 15 Minutos!
1. **Pele (picada/corte):** Lavar abundantemente com **água corrente e sabão neutro**. **NÃO espremer o dedo** (aumenta microlesão e absorção!), **NÃO passar água sanitária/éter/álcool forte dentro do corte**!
2. **Olhos / Boca:** Lavar abundantemente no **lava-olhos ou soro fisiológico 0,9% / água limpa** por 5 a 10 minutos.
3. **Identificar o Paciente-Fonte** (se possível, manter a amostra ou solicitar autorização rápida com a equipe médica da UBS para Testes Rápidos imediatos de **HIV, HBsAg e Anti-HCV** no paciente-fonte e no acidentado!).
4. **Encaminhamento Médico de Urgência Imediato:** Caso haja indicação de **PEP (Profilaxia Pós-Exposição ao HIV)**, o ideal é iniciar nas **primeiras 2 horas** (máximo absoluto até **72 horas**!), além de checar Anti-HBs / Imunoglobulina Hiperimune Hepatite B, abrir **CAT** e notificar no **SINAN**.

---

## 4. Tabela de Bolso: Valores Críticos (Pânico) — Notificação Imediata!

> **Imprima e cole ao lado do computador de liberação!** Sempre que confirmar um destes valores (após checar a amostra física contra hemólise/coágulo e repetir para confirmar!), **ligue ou avise imediatamente o médico ou enfermeiro responsável do Centro de Saúde** e registre no laudo/livro de valores críticos: *Data, Hora, Valor informado e Nome/Conselho de quem recebeu o comunicado!*

| Setor | Exame | Limite Crítico INFERIOR | Limite Crítico SUPERIOR | Principal Risco Imediato |
| :--- | :--- | :---: | :---: | :--- |
| **Bioquímica** | **Glicose (Adultos)** | **$< 45\text{ mg/dL}$** *(RN: $< 30\text{–}40$)* | **$> 450\text{ mg/dL}$** *(RN: $> 300$)* | Coma hipoglicêmico / Cetoacidose ou Estado Hiperosmolar |
| **Bioquímica** | **Potássio ($K^+$)** *(checar hemólise e EDTA!)* | **$< 2,8\text{ mEq/L}$** | **$> 6,2\text{ mEq/L}$** | Arritmia cardíaca fatal / Parada cardíaca |
| **Bioquímica** | **Sódio ($Na^+$)** | **$< 120\text{ mEq/L}$** | **$> 160\text{ mEq/L}$** | Edema cerebral, convulsão, coma |
| **Bioquímica** | **Cálcio Total** | **$< 6,5\text{ mg/dL}$** | **$> 13,0\text{ mg/dL}$** | Tetania, laringoespasmo / Arritmia, coma |
| **Bioquímica** | **Creatinina** *(sem DRC dialítica prévia conhecida)* | — | **$> 5,0\text{ mg/dL}$** *(ou subida aguda rápida)* | Uremia aguda / Urgência dialítica |
| **Bioquímica** | **Bilirrubina Total em Recém-Nascido** | — | **$\ge 15\text{ mg/dL}$** *(ou conforme horas de vida)* | Kernicterus (lesão neurológica irreversível!) |
| **Bioquímica** | **Triglicérides** | — | **$> 1.000\text{ mg/dL}$** | Pancreatite aguda necro-hemorrágica |
| **Hematologia** | **Hemoglobina** | **$< 7,0\text{ g/dL}$** | **$> 20,0\text{ g/dL}$** *(adultos)* | Hipóxia tecidual grave / Hiperviscosidade e trombose |
| **Hematologia** | **Hematócrito** | **$< 20\%$** | **$> 60\%$** *(adultos)* | Choque / Trombose |
| **Hematologia** | **Leucócitos Totais** | **$< 2.000/\mu\text{L}$** *(ou **Neutrófilos $< 500/\mu\text{L}$**)* | **$> 50.000/\mu\text{L}$** | Sepse neutropênica / Leucostase ou Leucemia Aguda |
| **Hematologia** | **Plaquetas** *(SEMPRE descartar grumos no EDTA antes!)* | **$< 20.000/\mu\text{L}$** *(ou $< 50.000$ na Dengue/Gestante!)* | **$> 1.000.000/\mu\text{L}$** | Hemorragia espontânea intracraniana / Trombose |
| **Hematoscopia** | **Achados Morfológicos de Emergência** | — | **Blastos**, **Esquizócitos + Plaquetopenia**, **Drepanócitos 1ª vez**, ***Plasmodium*/ Malária** | Leucemia Aguda (LPA!), PTT/SHU/HELLP, Crise Falciforme, Malária |
| **Coagulação** | **INR (TP)** | — | **$> 4,5\text{ a }5,0$** | Sangramento grave por intoxicação cumarínica |
| **Microbiologia** | **Baciloscopia de Escarro (BAAR)** | — | **Positivo (+, ++ ou +++) em caso novo** | Isolamento respiratório e início imediato de tratamento TB na UBS! |
| **Micro / Líquor** | **Gram de Líquor ou Hemocultura** *(se realizar)* | — | **Qualquer bactéria/fungo visualizado** | Meningite bacteriana / Sepse |
| **Sorologia Pré-Natal** | **VDRL / HIV / HBsAg positivo novo em Gestante** | — | **Reagente (caso novo na gestação)** | Tratamento imediato para bloquear transmissão vertical ao bebê! |

---

## 5. Checklist Diário do Farmacêutico no Laboratório Municipal

### Manhã — Antes de Iniciar as Coletas e Análises (15–20 min):
- [ ] Registrar temperaturas de todas as geladeiras, freezer, estufa, banho-maria e sala técnica.
- [ ] Ligar equipamentos, executar rotina automática de limpeza/inicialização (*startup / background check* do contador hematológico deve dar próximo de zero!).
- [ ] Conferir nível de água deionizada, solução de lavagem e esvaziar galão de esgoto dos aparelhos.
- [ ] Passar e aprovar os **Controles Internos (CIQ)** da Bioquímica, Hematologia, Coagulação e Tiras de Urina (e verificar validade dos cassetes/reagentes).
- [ ] Na sala de coleta: conferir estoque de tubos dentro da validade, agulhas, álcool 70%, curativos e nível da caixa Descarpack (< 2/3).

### Meio do Dia — Triagem e Bancada:
- [ ] Centrifugar tubos de soro/glicose dentro de 30–45 min após a coleta (evitar glicólise!).
- [ ] Processar **Urinas (EAS e semeadura de Uroculturas)** e **Fezes diarreicas a fresco** prioritariamente nas primeiras **2 horas**!
- [ ] Estender e corar lâminas de hemograma logo após a passagem no contador (< 3–4h da coleta).
- [ ] Ler placas de culturas semeadas no dia anterior (18–24h de estufa) e montar identificações/antibiogramas BrCAST.

### Tarde — Validação Pós-Analítica e Fechamento:
- [ ] Validar laudos cruzando setores! *(Ex.: Paciente tem Glicose sérica de 340 mg/dL → a fita de urina do mesmo paciente DEVE ter Glicosúria positiva! Se a fita de urina deu Glicose negativa num paciente com glicemia de 340 mg/dL, confira se não trocaram o pote de urina ou o tubo de sangue!).*
- [ ] Comunicar e registrar eventuais **Valores Críticos** e pedidos de recoleta diretamente à equipe da UBS.
- [ ] Executar limpeza diária com hipoclorito/enzimático das agulhas/sondas (*shutdown*) dos analisadores (evita entupimento no dia seguinte!).
- [ ] Descontaminar bancadas com álcool 70% / hipoclorito, guardar reagentes refrigerados imediatamente e registrar temperaturas da tarde.
