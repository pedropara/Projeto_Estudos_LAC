// Conteúdo interativo: Flashcards, Simulados de Bancada e Calculadoras Clínicas
window.LAC_STUDY_DATA = {
  flashcards: [
    {
      id: "fc-01",
      sector: "Atualização 10 Anos",
      q: "Qual norma da ANVISA regula atualmente (2026) os laboratórios clínicos no Brasil e como um laboratório clínico completo é classificado?",
      a: "A RDC ANVISA nº 978/2025 (que revogou a RDC 786/2023 e substituiu a antiga RDC 302/2005). O laboratório clínico tradicional completo é classificado como Serviço Tipo III."
    },
    {
      id: "fc-02",
      sector: "Atualização 10 Anos",
      q: "O que significa hoje a letra 'I' no antibiograma segundo o BrCAST / EUCAST?",
      a: "NÃO significa mais 'Intermediário'! Significa 'Sensível, aumentando exposição': há alta probabilidade de sucesso terapêutico se a dose/frequência/infusão for otimizada (ou quando o fármaco concentra naturalmente no sítio, como na urina)."
    },
    {
      id: "fc-03",
      sector: "Atualização 10 Anos",
      q: "Quais são os novos pontos de corte da glicemia de 1 HORA no TOTG 75g para adultos não gestantes (SBD / IDF)?",
      a: "Normal: < 155 mg/dL | Pré-diabetes: 155 a 208 mg/dL | Diabetes Mellitus: ≥ 209 mg/dL."
    },
    {
      id: "fc-04",
      sector: "Atualização 10 Anos",
      q: "Quais são os pontos de corte do TOTG 75g para Diabetes Mellitus Gestacional (24–28 semanas)?",
      a: "Jejum: ≥ 92 mg/dL (92 a 125) | 1 hora: ≥ 180 mg/dL | 2 horas: ≥ 153 mg/dL (153 a 199). Basta UM único ponto alterado para fechar DMG!"
    },
    {
      id: "fc-05",
      sector: "Atualização 10 Anos",
      q: "Como a suplementação de Biotina (vitamina B7 para cabelo/unhas) interfere nos imunoensaios de TSH e T4 Livre?",
      a: "Em ensaios estreptavidina-biotina: reduz falsamente os ensaios tipo sanduíche (TSH falsamente baixo) e eleva falsamente os competitivos (T4 Livre falsamente alto), simulando hipertireoidismo! Suspender biotina 48–72h antes."
    },
    {
      id: "fc-06",
      sector: "Pré-Analítico",
      q: "Qual é a ordem correta dos tubos na coleta a vácuo e o que acontece se o EDTA contaminar o tubo de soro?",
      a: "1º Hemocultura → 2º Azul (Citrato) → 3º Amarelo/Vermelho (Soro) → 4º Verde (Heparina) → 5º Roxo (EDTA) → 6º Cinza (Fluoreto). O EDTA K2/K3 eleva absurdamente o Potássio (K+ > 7) e zera/derruba o Cálcio e a Fosfatase Alcalina por quelação!"
    },
    {
      id: "fc-07",
      sector: "Pré-Analítico",
      q: "O que acontece com o TP/INR e TTPa se o tubo Azul (Citrato 3,2%) for preenchido abaixo da marca (< 90%)?",
      a: "Sobra citrato livre em excesso no plasma, que quela o cálcio adicionado pelo reagente no coagulômetro e ALARGA FALSAMENTE o TP/INR e o TTPa! Amostra subpreenchida deve ser rejeitada."
    },
    {
      id: "fc-08",
      sector: "Bioquímica",
      q: "Por que um paciente com hepatite aguda grave (TGP real = 2.800 U/L) pode apresentar TGP = 9 U/L em fotômetro semiautomático?",
      a: "Depleção de substrato! A altíssima concentração enzimática consome todo o NADH nos primeiros segundos antes da leitura óptica (absorbância inicial < 0,700 em 340 nm), deixando ΔA/min quase zero. Solução: diluir 1:10 em salina 0,9%!"
    },
    {
      id: "fc-09",
      sector: "Bioquímica",
      q: "Qual equação deve acompanhar obrigatoriamente a creatinina sérica de adultos e qual exame substituiu a urina de 24h na triagem renal de diabéticos?",
      a: "Equação CKD-EPI 2021 (sem fator de raça) para a TFGe, acompanhada da RAC (Razão Albumina/Creatinina, em mg/g; normal < 30 mg/g) em amostra isolada da primeira urina da manhã."
    },
    {
      id: "fc-10",
      sector: "Bioquímica",
      q: "Qual é o limite máximo de triglicérides aceitável no perfil lipídico coletado SEM jejum antes de recomendar nova coleta com jejum de 12h?",
      a: "Desejável sem jejum: < 175 mg/dL (com jejum: < 150 mg/dL). Se TG > 440 mg/dL sem jejum, o Consenso Brasileiro recomenda nova coleta com jejum de 12h."
    },
    {
      id: "fc-11",
      sector: "Hematologia",
      q: "O contador soltou Plaquetas = 19.000/µL em paciente assintomático. Qual é o passo a passo obrigatório antes de liberar?",
      a: "1) Checar microcoágulo no tubo; 2) Ler esfregaço sanguíneo procurando grumos/agregados plaquetários na franja (pseudotrombocitopenia por EDTA); 3) Se houver grumos, agitar em vórtex ou recoletar em Citrato Azul e multiplicar a plaqueta por 1,1!"
    },
    {
      id: "fc-12",
      sector: "Hematologia",
      q: "O contador soltou Hemácias = 1,40 milhão, Hb = 13,0 g/dL, VCM = 130 fL e CHCM = 46 g/dL. Qual é a causa e como corrigir?",
      a: "Crioaglutinina (autoaglutinação das hemácias a frio)! Incubar o tubo de EDTA em banho-maria a 37 °C por 15 a 30 minutos e passar imediatamente ainda morno no contador."
    },
    {
      id: "fc-13",
      sector: "Hematologia",
      q: "Como diferenciar Microcitose por Anemia Ferropriva de Traço Beta-Talassêmico no hemograma?",
      a: "Ferropriva: Hemácias baixas/normais, RDW ALTO (> 15–16%), hipocromia/eliptócitos e ferritina baixa. Traço Talassêmico: Contagem de Hemácias ALTA (> 5,2 milhões), VCM muito baixo (60–72 fL), RDW normal/discreto (12–14%) e codócitos/pontilhado basófilo."
    },
    {
      id: "fc-14",
      sector: "Hematologia",
      q: "Como diferenciar morfologicamente um Linfócito Reativo (viral/dengue) de um Blasto Leucêmico?",
      a: "Linfócito Reativo: população pleomórfica (variada), cromatina mais densa e citoplasma basofílico amplo que 'abraça/molda' as hemácias vizinhas. Blasto: população monomórfica, alta relação N/C, cromatina fina/frouxa ('rendada') e nucléolos evidentes (± bastonete de Auer)."
    },
    {
      id: "fc-15",
      sector: "Urinálise",
      q: "Quais são os parâmetros de centrifugação da urina padronizados pela ABNT NBR 15268:2025 e como diferenciar hemácia de levedura?",
      a: "Volume de 10 mL centrifugado a 400 x g (~1.500–1.800 rpm) por 5 min. Leveduras (Candida) são mais refringentes, ovais, exibem brotamento (gemulação) e NÃO lisam ao adicionar 1 gota de ácido acético 2% (que lisa as hemácias)."
    },
    {
      id: "fc-16",
      sector: "Urinálise",
      q: "Por que mais da metade das ITUs reais podem apresentar NITRITO NEGATIVO na tira reativa?",
      a: "Porque bactérias Gram-positivas (S. saprophyticus, Enterococcus, S. agalactiae) e Pseudomonas NÃO convertem nitrato em nitrito, OU a urina permaneceu menos de 4 horas na bexiga, OU há interferência de ácido ascórbico (vitamina C)."
    },
    {
      id: "fc-17",
      sector: "Urinálise",
      q: "Quais cristais urinários são SEMPRE patológicos e exigem destaque imediato no laudo?",
      a: "Cistina (placas hexagonais incolores — cistinúria), Leucina, Tirosina e Bilirrubina (hepatopatia grave) e Colesterol (síndrome nefrótica)."
    },
    {
      id: "fc-18",
      sector: "Parasitologia",
      q: "Como diferenciar cisto do complexo Entamoeba histolytica/E. dispar de cisto de Entamoeba coli no Lugol?",
      a: "E. histolytica/dispar: menor (10–15 µm), 1 a 4 núcleos (NUNCA > 4!) com cariossoma pequeno e CENTRAL. E. coli: maior (15–25 µm), cisto maduro com 5 a 8 núcleos e cariossoma EXCÊNTRICO."
    },
    {
      id: "fc-19",
      sector: "Parasitologia",
      q: "Qual método específico deve ser usado para pesquisar larvas de Strongyloides stercoralis e qual cuidado pré-analítico é indispensável?",
      a: "Método de Rugai ou Baermann-Moraes (termo-hidrotropismo em água morna 42–45 °C). As fezes NÃO podem ter ido à geladeira nem conter conservante (formol/MIF), pois as larvas precisam estar VIVAS para migrar!"
    },
    {
      id: "fc-20",
      sector: "Microbiologia",
      q: "Quais são as principais resistências intrínsecas de Klebsiella pneumoniae, Proteus mirabilis e Enterococcus spp. na urocultura?",
      a: "Klebsiella pneumoniae: SEMPRE Resistente à Ampicilina/Amoxicilina. Proteus mirabilis: SEMPRE Resistente à Nitrofurantoína (e Polimixina). Enterococcus spp.: SEMPRE Resistente a todas as Cefalosporinas e ao Sulfametoxazol-Trimetoprim in vivo!"
    },
    {
      id: "fc-21",
      sector: "Microbiologia",
      q: "Como detectar MRSA (S. aureus resistente à oxacilina) por disco-difusão no BrCAST?",
      a: "Pelo disco de Cefoxitina 30 µg! Halo < 22 mm em S. aureus confirma MRSA → reportar resistente a todos os beta-lactâmicos (penicilinas, amoxicilina-clavulanato, cefalexina, ceftriaxona, carbapenêmicos)."
    },
    {
      id: "fc-22",
      sector: "Imunologia / SUS",
      q: "O que é o Fenômeno Prozona no VDRL e como evitá-lo na rotina de pré-natal?",
      a: "Títulos altíssimos de anticorpos (comuns na sífilis secundária) impedem a floculação no soro puro, gerando FALSO NEGATIVO! Regra obrigatória: testar toda amostra simultaneamente pura E diluída 1:8."
    },
    {
      id: "fc-23",
      sector: "Imunologia / SUS",
      q: "Quando pedir NS1 vs. Sorologia IgM para Dengue na UBS?",
      a: "NS1: do 1º ao 5º dia de sintomas (fase virêmica, D1 = primeiro dia de febre). Sorologia IgM: somente a partir do 6º dia de sintomas (antes do 6º dia dá falso-negativo elevado!)."
    },
    {
      id: "fc-24",
      sector: "Qualidade",
      q: "Qual a diferença prática entre violação das regras 1_3s e 2_2s de Westgard no Controle Interno?",
      a: "1_3s (> 3 DP isolado) aponta principalmente ERRO ALEATÓRIO (bolha, fibrina, pipetagem). 2_2s (dois controles > 2 DP para o mesmo lado) aponta ERRO SISTEMÁTICO (reagente degradado, temperatura fora ou perda de calibração). Ambas bloqueiam a liberação!"
    },
    {
      id: "fc-25",
      sector: "Técnicas Manuais",
      q: "Como preparar o VHS (Westergren modificado) a partir do tubo Roxo de EDTA e por que não se lê mais a 2ª hora nem o Índice de Katz?",
      a: "Diluir na proporção exata 4:1 -> 1.600 µL (1,6 mL) de sangue EDTA em temperatura ambiente + 400 µL (0,4 mL) de Citrato de Sódio 3,8% (ou Salina 0,85%). Montar a 90° rigorosamente vertical longe de vibração e ler apenas em 60 min (excluindo a camada de leucócitos). A 2ª hora e o Índice de Katz foram abolidos pelo ICSH e SBPC/ML por não agregarem valor clínico!"
    },
    {
      id: "fc-26",
      sector: "Técnicas Manuais",
      q: "Quais erros técnicos ACELERAM falsamente vs. RETARDAM falsamente o resultado do VHS?",
      a: "ACELERAM (falso alto): inclinar a pipeta (3° já aumenta 30%!), vibração de centrífuga na mesma bancada e calor (> 25 °C). RETARDAM (falso baixo): sangue velho (> 4h em T.A.), montar amostra gelada recém-saída da geladeira, microcoágulos ou bolhas."
    },
    {
      id: "fc-27",
      sector: "Técnicas Manuais",
      q: "Qual é a diluição e o fator multiplicador para contagem manual de Leucócitos na Câmara de Neubauer com Líquido de Türk?",
      a: "Diluição 1:20 (380 µL de Líquido de Türk + 20 µL de sangue EDTA). Contam-se os 4 quadrantes grandes laterais (L1+L2+L3+L4) em 10x e multiplica-se a soma por 50 para obter Leucócitos/µL!"
    },
    {
      id: "fc-28",
      sector: "Técnicas Manuais",
      q: "Por que nos testes de Coombs Direto/Indireto e Pesquisa de D Fraco é obrigatório lavar as hemácias 3 a 4 vezes decantando totalmente a última salina?",
      a: "Porque quantidades mínimas (traços) de imunoglobulina IgG livre residual do soro/plasma neutralizam o reagente Soro de Coombs (Antiglobulina Humana), causando resultado FALSO NEGATIVO!"
    },
    {
      id: "fc-29",
      sector: "Imunologia / SUS",
      q: "O que é o Efeito Gancho (Hook Effect) no teste rápido de Beta-hCG em cassete e como resolvê-lo na bancada?",
      a: "Entre a 8ª e a 12ª semana de gestação (ou em mola hidatiforme / gemelaridade), níveis altíssimos de Beta-hCG (> 100.000 mUI/mL) saturam separadamente os anticorpos móveis e fixos do cassete, gerando linha fraca ou FALSO NEGATIVO! Conduta: diluir a urina/soro 1:10 em salina NaCl 0,9% e repetir em novo cassete."
    },
    {
      id: "fc-30",
      sector: "Urinálise",
      q: "Como calcular a rotação exata (RPM) da centrífuga para atingir os 400 × g exigidos pela ABNT NBR 15268:2025 no EAS?",
      a: "Usar a equação RCF = 1,118 × 10⁻⁵ × Raio (cm) × RPM² (ou isolando RPM = √[RCF / (0,00001118 × Raio)]). O raio é medido em centímetros do eixo central até o fundo do tubo inclinado na horizontal."
    },
    {
      id: "fc-31",
      sector: "Qualidade",
      q: "O que a RDC ANVISA nº 978/2025 exige para reagentes abertos/soluções na bancada e para exames terceirizados ao laboratório de apoio?",
      a: "Reagentes abertos, corantes e controles reconstituídos precisam de etiqueta com nome, lote, data de abertura/preparo, nova validade pós-abertura e rubrica (zero vencidos na área técnica!). Na terceirização, exige-se contrato formal, alvará/CEQ do apoio e identificação clara no laudo final de qual laboratório executou a análise."
    },
    {
      id: "fc-32",
      sector: "Hematologia",
      q: "Como usar o Índice de Mentzer e o IPR (Índice de Produção Reticulocitária) na investigação de anemias?",
      a: "Índice de Mentzer = VCM ÷ Hemácias (milhões/µL): na microcitose, < 13 sugere Traço Beta-Talassêmico e > 13 sugere Anemia Ferropriva. IPR = [Reticulócitos (%) × (Ht/45)] ÷ Fator de Maturação (1,0 a 2,5 conforme Ht): < 2,0 indica anemia hipoproliferativa e ≥ 2,0 indica resposta medular regenerativa (hemólise ou sangramento)."
    }
  ],

  cases: [
    {
      id: "case-01",
      sector: "Hematologia",
      title: "Caso 1 — Plaqueta de Pânico em Paciente Assintomático",
      scenario: "Homem de 54 anos veio da UBS para exames pré-operatórios de hérnia inguinal. Nega sangramentos, manchas roxas ou febre. Contador de 3 partes libera: Hb = 14,8 g/dL, Leucócitos = 6.900/µL, Plaquetas = 22.000/µL (flag PLT Clumps).",
      question: "Qual deve ser sua conduta imediata na bancada?",
      options: [
        "Liberar imediatamente 22.000/µL como valor crítico e encaminhar o paciente ao pronto-socorro para transfusão de plaquetas.",
        "Checar presença de coágulo no tubo e examinar o esfregaço sanguíneo; confirmando grumos plaquetários sem coágulo (pseudotrombocitopenia por EDTA), recoletar em tubo Azul (Citrato 3,2%) e multiplicar a contagem de plaquetas por 1,1.",
        "Diluir o sangue do tubo de EDTA 1:2 com salina fisiológica e passar novamente no aparelho.",
        "Incubar o tubo a 4 °C na geladeira por 30 minutos para estabilizar as plaquetas e repetir."
      ],
      correct: 1,
      explanation: "Clássica Pseudotrombocitopenia Dependente de EDTA! Anticorpos naturais aglutinam plaquetas na presença de EDTA em temperatura ambiente. Nunca libere plaquetopenia sem olhar a franja da lâmina! Confirmados os agregados, recoleta-se em Citrato de Sódio 3,2% (multiplicando o resultado por 1,1 devido à proporção 9:1)."
    },
    {
      id: "case-02",
      sector: "Bioquímica",
      title: "Caso 2 — Paciente Ictérico com Transaminases 'Normais'",
      scenario: "Jovem de 19 anos atendido na UBS com náuseas, olhos amarelados (icterícia) e urina cor de Coca-Cola há 3 dias. Soro intensamente ictérico: Bilirrubina Total = 8,6 mg/dL (Direta = 6,9 mg/dL). Porém, no analisador semiautomático UV (340 nm), a TGP (ALT) saiu 11 U/L com absorbância inicial de 0,290.",
      question: "O que ocorreu analiticamente e como proceder?",
      options: [
        "Liberar TGP = 11 U/L, pois trata-se apenas de Síndrome de Gilbert sem lesão hepática.",
        "A bilirrubina direta degradou a enzima TGP no soro; solicitar nova coleta em tubo com fluoreto.",
        "Houve depleção total de substrato (NADH) nos primeiros segundos porque a TGP real é altíssima (> 1.500 U/L); diluir o soro 1:10 em NaCl 0,9%, repetir e multiplicar por 10.",
        "Recalibrar a TGP usando o soro ictérico do paciente como branco."
      ],
      correct: 2,
      explanation: "Armadilha clássica da hepatite viral aguda em cinética UV decrescente (340 nm)! Quando a TGO/TGP é muito alta, todo o NADH é consumido antes da janela de leitura (absorbância inicial cai abaixo de ~0,700), gerando ΔA/min próximo de zero. Ao diluir 1:10, o valor real aparece (ex.: 215 × 10 = 2.150 U/L!)."
    },
    {
      id: "case-03",
      sector: "Pré-Analítico / Bioquímica",
      title: "Caso 3 — Potássio Incompatível com a Vida",
      scenario: "Senhora de 62 anos, hipertensa, veio caminhando tranquila para exames de rotina do Hiperdia. Coleta difícil feita na seringa pela técnica nova. Resultados: Glicose = 104 mg/dL, Creatinina = 0,85 mg/dL, Potássio (K+) = 8,4 mEq/L e Cálcio Total = 3,1 mg/dL. Soro completamente límpido, sem nenhuma hemólise!",
      question: "Qual é a causa exata dessa combinação absurda (K+ altíssimo + Cálcio baixíssimo sem hemólise)?",
      options: [
        "Contaminação cruzada com EDTA K2/K3 durante a coleta/transferência dos tubos (o potássio do sal de EDTA elevou o K+ e o EDTA quelou o cálcio sérico!).",
        "Insuficiência renal aguda hipercalêmica silenciosa associada a hipoparatireoidismo.",
        "Garroteamento por 90 segundos durante a punção venosa.",
        "Falta de jejum de 12 horas antes da coleta."
      ],
      correct: 0,
      explanation: "Assinatura inconfundível de contaminação por EDTA potássico (K2EDTA ou K3EDTA)! Ocorre quando se coleta o tubo Roxo antes do tubo de Soro a vácuo ou quando a ponta da seringa/agulha encosta na parede com EDTA antes de encher o tubo de soro. Nunca libere — convoque recoleta imediata!"
    },
    {
      id: "case-04",
      sector: "Microbiologia (BrCAST)",
      title: "Caso 4 — Dúvida Médica sobre o Novo 'I' e Resistência Intrínseca",
      scenario: "Urocultura de idoso com sonda vesical cresce > 100.000 UFC/mL de Proteus mirabilis (colônia lactose negativa, urease fortemente positiva, véu no Ágar Sangue). No disco-difusão, você testa os antimicrobianos da rotina.",
      question: "Qual conduta está 100% CORRETA segundo o BrCAST antes de liberar o laudo?",
      options: [
        "Liberar Nitrofurantoína como Sensível caso forme um pequeno halo de 18 mm, pois concentra bem na urina.",
        "Reportar Nitrofurantoína obrigatoriamente como Resistente (resistência intrínseca do Proteus mirabilis!) e incluir nota de rodapé explicando que eventuais fármacos classificados como 'I' significam 'Sensível, aumentando exposição'.",
        "Trocar todos os resultados 'I' para 'R' no sistema para proteger o paciente de falha terapêutica.",
        "Recusar a cultura porque o véu (swarming) do Proteus no Ágar Sangue significa contaminação de coleta."
      ],
      correct: 1,
      explanation: "Proteus mirabilis possui resistência intrínseca à Nitrofurantoína (e também alcaliniza a urina pela urease, onde a nitrofurantoína perde atividade!). Além disso, no BrCAST o 'I' é uma categoria de SENSIBILIDADE mediante dose/exposição aumentada, nunca devendo ser convertida arbitrariamente em R."
    },
    {
      id: "case-05",
      sector: "Sorologia / Pré-Natal",
      title: "Caso 5 — Gestante com Teste Rápido de Sífilis (+) e VDRL Puro (–)",
      scenario: "Gestante de 14 semanas apresenta Teste Rápido Treponêmico REAGENTE na UBS e lesões cutâneas maculopapulares nas palmas das mãos. No laboratório, ao fazer o VDRL usando apenas soro puro (não diluído), você não observa grumos típicos de floculação.",
      question: "Por que você NÃO pode liberar esse VDRL como 'Não Reagente' de imediato?",
      options: [
        "Porque o VDRL só positiva após a 28ª semana de gestação.",
        "Pelo risco de Fenômeno Prozona (excesso de anticorpos na sífilis secundária bloqueando a floculação no soro puro)! É obrigatório testar o VDRL diluído (no mínimo 1:8 e diluições seriadas).",
        "Porque todo Teste Rápido treponêmico positivo em gestante é falso-positivo da gravidez.",
        "Porque o VDRL deve ser feito com sangue total em EDTA e não com soro."
      ],
      correct: 1,
      explanation: "Na sífilis secundária (lesões palmo-plantares!), os títulos de VDRL costumam ser ≥ 1:128 ou 1:256, causando Fenômeno Prozona no soro puro. Ao diluir 1:8, 1:16, 1:32..., a floculação aparece intensamente! Deixar passar prozona em gestante causa sífilis congênita evitável."
    },
    {
      id: "case-06",
      sector: "Hematologia",
      title: "Caso 6 — CHCM de 45 g/dL e Quebra da Regra dos 3",
      scenario: "Idosa de 71 anos com infecção respiratória recente. O contador libera: Hemácias = 1,52 milhão/µL, Hemoglobina = 12,9 g/dL, Hematócrito = 19,8%, VCM = 130,2 fL, CHCM = 65,1 g/dL. Ao inclinar o tubo de EDTA contra a luz, nota-se microareia avermelhada na parede.",
      question: "Como resolver esse artefato para liberar o hemograma verdadeiro?",
      options: [
        "Aquecer o tubo de EDTA em banho-maria a 37 °C por 20 minutos e reprocessar imediatamente ainda aquecido.",
        "Solicitar nova coleta em tubo de Fluoreto de Sódio.",
        "Centrifugar o tubo de EDTA, descartar metade do plasma e passar novamente.",
        "Liberar como Anemia Megaloblástica grave devido ao VCM de 130 fL."
      ],
      correct: 0,
      explanation: "Trata-se de Crioaglutinina (anticorpos IgM que aglutinam hemácias abaixo de 30 °C, comum pós-Mycoplasma ou viroses). Os grumos de 2–4 hemácias são contados como 1 célula gigante, derrubando a contagem de hemácias e explodindo VCM e CHCM (> 36,5 g/dL). A 37 °C os anticorpos se desligam e os índices normalizam!"
    },
    {
      id: "case-07",
      sector: "Bioquímica / Pré-Natal",
      title: "Caso 7 — Curva Glicêmica (TOTG 75g) na Gestante",
      scenario: "Gestante na 26ª semana realiza TOTG com 75g de glicose anidra. Resultados obtidos: Jejum = 89 mg/dL | 1 hora = 183 mg/dL | 2 horas = 144 mg/dL.",
      question: "Qual é a interpretação correta segundo os critérios SBD / OMS / Ministério da Saúde para gestantes?",
      options: [
        "Exame totalmente normal, pois o jejum está < 92 e o ponto de 2h está < 153 mg/dL.",
        "Compatível com Pré-diabetes gestacional, pois na nova regra da SBD diabetes em 1h exige ≥ 209 mg/dL.",
        "Compatível com Diabetes Mellitus Gestacional (DMG), pois na gestante basta UM único ponto atingir ou superar os limites (Jejum ≥ 92, 1h ≥ 180 ou 2h ≥ 153 mg/dL).",
        "Exame inválido; é obrigatório repetir com sobrecarga de 100g em 4 tempos."
      ],
      correct: 2,
      explanation: "Não misture os pontos de corte do adulto não gestante (1h ≥ 209 mg/dL) com os da GESTANTE! Na gestação (24–28 semanas), os cortes do TOTG 75g são Jejum ≥ 92, 1h ≥ 180 e 2h ≥ 153 mg/dL — e apenas 1 valor alterado (aqui 1h = 183 mg/dL) já estabelece o diagnóstico de DMG!"
    },
    {
      id: "case-08",
      sector: "Urinálise",
      title: "Caso 8 — Discrepância entre Tira Reativa e Microscopia",
      scenario: "Mulher de 34 anos tomando polivitamínico efervescente diário ('1g de Vitamina C para imunidade'). Tira reativa de urina: pH 5,5, Densidade 1.020, Esterase (+), Nitrito (Negativo), Sangue/Hemoglobina (Negativo), Glicose (Negativo). Na microscopia 40x: 28 leucócitos/campo, 22 hemácias típicas/campo (que lisam ao pingar ácido acético 2%) e bacteriúria moderada.",
      question: "O que explica a tira ter dado Sangue Negativo diante de 22 hemácias verdadeiras por campo?",
      options: [
        "Interferência química do Ácido Ascórbico (Vitamina C) excretado na urina, que reduz o cromógeno/peróxido da almofada de sangue (e também pode negativar glicose e nitrito!).",
        "As hemácias íntegras nunca reagem na tira reativa; a tira só detecta hemoglobina livre.",
        "O pH ácido 5,5 inativa o reagente de sangue da tira.",
        "Certeza absoluta de troca de amostra entre dois pacientes."
      ],
      correct: 0,
      explanation: "O Ácido Ascórbico (Vitamina C) é um potente agente redutor e o maior causador de FALSO-NEGATIVO nas áreas de Sangue/Hemoglobina, Glicose, Bilirrubina e Nitrito das tiras reativas! Por isso a sedimentoscopia microscópica padronizada (NBR 15268:2025) continua insubstituível e deve constar observação de possível interferência por ácido ascórbico."
    },
    {
      id: "case-09",
      sector: "Parasitologia",
      title: "Caso 9 — Ameba no Exame de Fezes: Tratar ou Comensal?",
      scenario: "No sedimento do Hoffman corado com Lugol de uma criança assintomática da creche municipal, você encontra cistos esféricos medindo ~22 µm. Ao girar suavemente o parafuso micrométrico, você conta 6 a 7 núcleos com cariossoma excêntrico em cada cisto.",
      question: "Qual é a identificação correta para o laudo?",
      options: [
        "Cistos do complexo Entamoeba histolytica/Entamoeba dispar (patogênica).",
        "Cistos de Entamoeba coli (ameba comensal não patogênica, devendo ser relatada no laudo como indicador de exposição fecal-oral).",
        "Cistos de Giardia duodenalis.",
        "Cistos de Endolimax nana."
      ],
      correct: 1,
      explanation: "Regra de ouro das amebas: Cisto com MAIS DE 4 NÚCLEOS (5 a 8 núcleos) e cariossoma excêntrico é Entamoeba coli! O complexo E. histolytica/E. dispar tem no máximo 4 núcleos com cariossoma pequeno e central. Mesmo comensal, E. coli deve ser relatada no laudo!"
    },
    {
      id: "case-10",
      sector: "Parasitologia",
      title: "Caso 10 — Eosinofilia Antes de Corticoide em Dose Alta",
      scenario: "Médico do Centro de Saúde liga para você: vai iniciar Prednisona 60 mg/dia para um lavrador de 58 anos com doença autoimune, mas viu Eosinófilos = 1.650/µL (19%) no hemograma e quer descartar estrongiloidíase para evitar síndrome de hiperinfecção fatal. Um Hoffman simples veio negativo.",
      question: "Qual recomendação técnica você deve dar ao médico e ao paciente?",
      options: [
        "Repetir apenas o método de Faust com fezes conservadas em formol 10%.",
        "Coletar 3 amostras de fezes FRESCAS (entregues rapidamente, SEM refrigerar e SEM conservante!) para executar o método de Rugai ou Baermann-Moraes (termo-hidrotropismo de larvas vivas).",
        "Solicitar Pesquisa de Sangue Oculto nas Fezes.",
        "Fazer fita gomada perianal (método de Graham)."
      ],
      correct: 1,
      explanation: "No Strongyloides stercoralis, os ovos eclodem ainda no intestino e o que sai nas fezes são LARVAS RABDITOIDES (e não ovos!), em eliminação irregular. Hoffman e Faust têm baixa sensibilidade para larvas; o padrão ouro parasitológico é Baermann-Moraes ou Rugai em 3 amostras frescas não refrigeradas!"
    },
    {
      id: "case-11",
      sector: "Imunologia / Pré-Natal",
      title: "Caso 11 — Toxoplasmose IgG (+) e IgM (+) no 1º Trimestre",
      scenario: "Gestante com 11 semanas de idade gestacional faz a triagem de 1º trimestre: Toxoplasmose IgG = Reagente (alto título) e Toxoplasmose IgM = Reagente. Ela está desesperada achando que adquiriu toxoplasmose esta semana.",
      question: "Qual exame complementar na mesma amostra esclarece se a infecção ocorreu antes da gravidez?",
      options: [
        "Teste de Avidez de IgG para Toxoplasmose: se apresentar ALTA avidez antes de 16 semanas de gestação, indica infecção antiga adquirida há mais de 4 meses (antes da concepção), sendo o IgM apenas residual!",
        "Repetir apenas o IgM em jejum de 12 horas, pois lipemia causa 100% dos IgM positivos.",
        "VDRL quantitativo para descartar reação cruzada.",
        "Coombs Indireto."
      ],
      correct: 0,
      explanation: "O IgM de Toxoplasmose pode permanecer reagente (IgM residual/persistente) por 12 a 24 meses nos imunoensaios atuais! Quando colhido até a 16ª semana de gestação, um resultado de ALTA Avidez de IgG prova que a maturação dos anticorpos tem > 4 meses (pré-concepcional)."
    },
    {
      id: "case-12",
      sector: "Controle de Qualidade",
      title: "Caso 12 — Controle Interno de Glicose e Colesterol Estourando Juntos",
      scenario: "Na abertura da rotina às 7h15, você passa o Soro Controle Nível 1 e Nível 2 na Bioquímica. Glicose, Colesterol, Proteínas Totais, Cálcio e Ureia deram TODOS entre +2,6 DP e +3,4 DP acima da média nos dois níveis! Ontem os reagentes estavam perfeitos.",
      question: "Antes de sair recalibrando todos os analitos do aparelho, qual é a causa mais provável desse aumento global simultâneo?",
      options: [
        "Todos os 5 kits de reagentes estragaram simultaneamente durante a noite na geladeira.",
        "Erro no soro controle: evaporação das alíquotas de controle deixadas destampadas OU reconstituição do frasco liofilizado com volume de água menor que o exigido na bula!",
        "A lâmpada do fotômetro queimou apenas para o controle.",
        "É variação normal (regra 1_2s); pode liberar os pacientes normalmente."
      ],
      correct: 1,
      explanation: "Raciocínio clássico de bancada! Quando VÁRIOS analitos de químicas completamente diferentes (enzimáticos, colorimétricos, UV) sobem juntos na mesma proporção no controle, o problema quase sempre está NO PRÓPRIO CONTROLE (reconstituição com menos água ou evaporação na cubeta!). Se você recalibrar o aparelho usando esse controle/calibrador concentrado, vai jogar todos os pacientes para baixo!"
    },
    {
      id: "case-13",
      sector: "Técnicas Manuais (VHS)",
      title: "Caso 13 — VHS Discrepante na Mesma Manhã",
      scenario: "Estagiário montou uma bateria de 8 exames de VHS (Westergren modificado: 1,6 mL de sangue EDTA + 0,4 mL de citrato 3,8%) em uma estante apoiada ao lado da centrífuga de urina/soro e levemente desnivelada. Quase todos os pacientes jovens saudáveis saíram com VHS entre 35 e 55 mm na 1ª hora, e o médico mais antigo da UBS ainda pediu para calcular o 'Índice de Katz com a 2ª hora'.",
      question: "Qual é a análise técnica e a conduta correta?",
      options: [
        "Deixar os tubos mais 60 minutos na mesma bancada para ler a 2ª hora e liberar o Índice de Katz solicitado.",
        "A vibração da centrífuga e a inclinação da estante (3° já elevam o VHS em 30%!) causaram aceleração espúria em lote; transferir a estante para bancada exclusiva nivelada a 90° livre de vibração, repetir as amostras (< 4h da coleta) em 60 min e orientar que a leitura de 2ª hora / Índice de Katz foi abolida pelo ICSH e SBPC/ML.",
        "Guardar os tubos de EDTA na geladeira e montar o VHS imediatamente com o sangue a 4 °C para frear a queda.",
        "Trocar o diluente por água destilada na proporção 1:1."
      ],
      correct: 1,
      explanation: "Inclinação da pipeta (efeito Boycott: apenas 3° aceleram a queda em até 30%!) e vibração mecânica de centrífugas são as maiores causas de falso aumento coletivo de VHS! Além disso, sangue a 4 °C retarda falsamente o exame (deve estar a 18–25 °C) e o Índice de Katz/2ª hora não deve mais ser realizado."
    },
    {
      id: "case-14",
      sector: "Técnicas Manuais (Microbiologia)",
      title: "Caso 14 — Leitura do Tubo de TSI na Coprocultura",
      scenario: "Colônia lactose-negativa (incolor no Ágar MacConkey e com centro preto no Ágar SS) de paciente com diarreia febril foi repicada em Ágar TSI com tampa levemente frouxa a 35 °C por 20h. Resultado: Rampa Vermelha (Alcalina) / Fundo Amarelo (Ácido) com forte enegrecimento preto (H2S +) e rachadura de gás no ágar (K/A, gás+, H2S+). Urease foi negativa e Lisina positiva.",
      question: "Qual enteropatógeno clássico apresenta exatamente esse perfil?",
      options: [
        "Escherichia coli enteropatogênica.",
        "Shigella sonnei.",
        "Salmonella enterica.",
        "Pseudomonas aeruginosa."
      ],
      correct: 2,
      explanation: "TSI K/A (só fermenta glicose, rampa vermelha e fundo amarelo) + H2S positivo (preto) + gás + Urease NEGATIVA é o perfil clássico de Salmonella! (Proteus também produz H2S em K/A, mas tem Urease fortemente positiva em poucas horas; Shigella faz K/A SEM gás e SEM H2S; Pseudomonas faz K/K tudo vermelho)."
    },
    {
      id: "case-15",
      sector: "Imunologia / Pré-Natal",
      title: "Caso 15 — Gestante Visível com Beta-hCG Rápido Negativo",
      scenario: "Mulher de 28 anos procura a UBS com 10 semanas de amenorreia, náuseas e vômitos intensos, mamas túrgidas e útero palpavelmente aumentado além do esperado para a idade gestacional. A técnica realiza teste rápido imunocromatográfico de Beta-hCG na urina pura e obtém linha C nítida e linha T ausente (negativo).",
      question: "Qual fenômeno explica esse falso-negativo e qual a conduta imediata na bancada?",
      options: [
        "Liberar como negativo definitivo, pois testes imunocromatográficos nunca falham após 6 semanas de atraso menstrual.",
        "Efeito Gancho (Hook Effect) por excesso extremo de Beta-hCG (> 100.000 mUI/mL na 8ª–12ª semana, gestação gemelar ou mola hidatiforme), que satura separadamente os anticorpos móveis e fixos; diluir a urina/soro 1:10 em NaCl 0,9% e repetir em novo cassete (além de sugerir Beta-hCG quantitativo sérico).",
        "Ferver a urina por 5 minutos para destruir interferentes e repetir no mesmo cassete já utilizado.",
        "Pingar 1 gota de ácido acético 2% diretamente na janela de leitura do cassete."
      ],
      correct: 1,
      explanation: "Clássico Efeito Gancho (Hook Effect)! Entre a 8ª e a 12ª semana — especialmente em gravidez gemelar ou doença trofoblástica gestacional (mola) — o excesso absurdo de Beta-hCG impede a formação do sanduíche antígeno-anticorpo no cassete. Ao diluir 1:10 em salina 0,9%, a concentração cai para a faixa ideal e a linha T fica fortemente positiva!"
    },
    {
      id: "case-16",
      sector: "Imunologia / Arboviroses",
      title: "Caso 16 — Escolha do Exame de Dengue no 2º Dia de Febre",
      scenario: "Paciente de 35 anos chega à UBS com febre alta de 39,2 °C iniciada ontem (D2 de sintomas), mialgia intensa e dor retro-orbitária. O médico solicitou 'Dengue IgM' e o teste rápido resultou NEGATIVO. O paciente quer ir embora tranquilizado achando que não tem dengue.",
      question: "Qual é a análise técnica correta para orientar o médico e o paciente?",
      options: [
        "Confirmar exclusão definitiva de dengue, já que IgM é o marcador mais precoce desde o 1º dia de febre.",
        "Explicar que antes do 6º dia de febre a sorologia IgM apresenta alta taxa de falso-negativo (janela sorológica)! O exame adequado entre D1 e D5 é o Antígeno NS1, acompanhado de hemograma seriado para monitorar queda de plaquetas e aumento do hematócrito.",
        "Trocar o pedido por VDRL para descartar reação cruzada com sífilis.",
        "Solicitar apenas Dengue IgG no 2º dia de sintomas para diagnosticar infecção aguda."
      ],
      correct: 1,
      explanation: "D1 é sempre o primeiro dia de febre! Do 1º ao 5º dia (fase virêmica), deve-se pesquisar o Antígeno NS1. A sorologia IgM só deve ser solicitada a partir do 6º dia de sintomas (≥ D6); pedi-la no D2 leva a falsos-negativos perigosos e perda do acompanhamento de sinais de alarme (hemoconcentração e plaquetopenia)."
    }
  ]
};
