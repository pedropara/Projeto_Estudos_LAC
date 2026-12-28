// Atlas Visual de Microscopia Clínica: Fotomicrografias Reais + Esquemas Morfológicos SVG Anotados
window.LAC_ATLAS_ITEMS = [
  // ==================== HEMATOLOGIA ====================
  {
    id: "hem_sickle",
    category: "Hematologia",
    subcategory: "Série Vermelha",
    name: "Drepanócitos (Hemácias em Foice)",
    stain: "Panótico / Giemsa — 100x",
    urgency: "Crítico / Alerta",
    photo: "assets/atlas/photos/hem_sickle.jpg",
    features: [
      "Hemácias alongadas, curvas em meia-lua/foice com extremidades pontiagudas rígidas.",
      "Frequentemente acompanhadas de codócitos (células em alvo), policromasia e eritroblastos circulantes.",
      "Polimerização da HbS sob desoxigenação."
    ],
    dontConfuse: "Eliptócitos/ovalócitos da anemia ferropriva têm extremidades ARREDONDADAS ('em charuto'), nunca pontas agudas em foice!",
    clinical: "Anemia Falciforme (HbSS) ou S-beta-talassemia / HbSC. Se 1º achado sem diagnóstico prévio, comunicar médico da UBS e sugerir Eletroforese/HPLC de Hemoglobina.",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de drepanócito">
      <rect width="220" height="160" rx="12" fill="#fdf6f6"/>
      <circle cx="52" cy="48" r="20" fill="#f29b9b" stroke="#c95b5b" stroke-width="2"/>
      <circle cx="52" cy="48" r="8" fill="#fde8e8"/>
      <text x="52" y="80" font-size="9" text-anchor="middle" fill="#666">Normal</text>
      <path d="M 110 115 C 120 65, 160 40, 192 36 C 165 60, 145 88, 138 130 C 125 105, 118 108, 110 115 Z" fill="#d94848" stroke="#8f1d1d" stroke-width="2"/>
      <path d="M 88 122 C 110 112, 138 112, 165 134 C 138 128, 112 128, 88 122 Z" fill="#e05252" stroke="#8f1d1d" stroke-width="1.8"/>
      <line x1="188" y1="38" x2="150" y2="20" stroke="#333" stroke-width="1.2"/>
      <text x="146" y="17" font-size="9.5" font-weight="bold" text-anchor="end" fill="#222">Ponta afilada rígida</text>
      <text x="110" y="152" font-size="10" font-weight="bold" text-anchor="middle" fill="#8f1d1d">Drepanócito (Foice)</text>
    </svg>`
  },
  {
    id: "hem_schistocyte",
    category: "Hematologia",
    subcategory: "Série Vermelha",
    name: "Esquizócitos (Fragmentos Eritrocitários)",
    stain: "Panótico / Giemsa — 100x",
    urgency: "Crítico / Alerta",
    photo: "assets/atlas/photos/hem_schistocyte.jpg",
    features: [
      "Fragmentos menores que uma hemácia normal, sem halo central pálido.",
      "Formatos clássicos: capacete ('helmet cell'), triângulo, meia-lua cortada a fio (queratócito com 'chifres').",
      "Causados por cisalhamento mecânico da hemácia em redes de fibrina microvascular."
    ],
    dontConfuse: "Equinócitos/crenadas artefatuais (têm espículas simétricas ao redor de toda a célula). Esquizócitos têm bordas retas de corte!",
    clinical: "EMERGÊNCIA MÉDICA se associado a plaquetopenia: PTT, SHU, CIVD ou Síndrome HELLP / Pré-eclâmpsia grave em gestantes! Sempre relatar (mesmo < 1% se dominante) e notificar médico!",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de esquizócitos">
      <rect width="220" height="160" rx="12" fill="#fdf6f6"/>
      <path d="M 35 75 A 22 22 0 1 1 78 75 L 65 72 L 50 78 Z" fill="#dc4c4c" stroke="#8f1d1d" stroke-width="2"/>
      <polygon points="115,45 145,78 105,86" fill="#dc4c4c" stroke="#8f1d1d" stroke-width="2"/>
      <path d="M 165 60 A 20 20 0 1 0 195 92 C 182 84, 175 75, 165 60 Z" fill="#dc4c4c" stroke="#8f1d1d" stroke-width="2"/>
      <text x="56" y="112" font-size="9" text-anchor="middle" fill="#444">Capacete</text>
      <text x="124" y="112" font-size="9" text-anchor="middle" fill="#444">Triangular</text>
      <text x="180" y="112" font-size="9" text-anchor="middle" fill="#444">Queratócito</text>
      <text x="110" y="146" font-size="10" font-weight="bold" text-anchor="middle" fill="#8f1d1d">Sem palidez central • Corte reto</text>
    </svg>`
  },
  {
    id: "hem_target",
    category: "Hematologia",
    subcategory: "Série Vermelha",
    name: "Codócitos (Hemácias em Alvo)",
    stain: "Panótico / Giemsa — 100x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/hem_target.jpg",
    features: [
      "Ponto central corado de hemoglobina cercado por um anel claro e uma borda periférica corada ('alvo de tiro').",
      "Excesso de membrana lipídica em relação ao volume de hemoglobina intracelular."
    ],
    dontConfuse: "Artefato de secagem lenta em área muito grossa do esfregaço (sempre confirmar na zona ideal monocamada!).",
    clinical: "Traço Beta-Talassêmico (VCM bem baixo 60–72 fL + Hemácias > 5,2 milhões + RDW normal!), Hemoglobinopatia C (HbC), hepatopatias obstrutivas e pós-esplenectomia.",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de codócito">
      <rect width="220" height="160" rx="12" fill="#fdf6f6"/>
      <circle cx="80" cy="75" r="32" fill="#e46c6c" stroke="#9e2a2a" stroke-width="2"/>
      <circle cx="80" cy="75" r="20" fill="#fdf2f2"/>
      <circle cx="80" cy="75" r="10" fill="#e46c6c"/>
      <circle cx="155" cy="82" r="26" fill="#e46c6c" stroke="#9e2a2a" stroke-width="2"/>
      <circle cx="155" cy="82" r="16" fill="#fdf2f2"/>
      <circle cx="155" cy="82" r="8" fill="#e46c6c"/>
      <text x="110" y="145" font-size="10" font-weight="bold" text-anchor="middle" fill="#8f1d1d">Centro corado + Anel pálido ("Alvo")</text>
    </svg>`
  },
  {
    id: "hem_spherocyte",
    category: "Hematologia",
    subcategory: "Série Vermelha",
    name: "Esferócitos",
    stain: "Panótico / Giemsa — 100x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/hem_spherocyte.jpg",
    features: [
      "Hemácias menores que o normal (microesferócitos), perfeitamente redondas e hipercoradas (densas).",
      "AUSÊNCIA total do halo central pálido.",
      "Única condição real em que o CHCM costuma subir para 36,0 a 38,0 g/dL!"
    ],
    dontConfuse: "Na borda extrema (franja final) da lâmina todas as hemácias ficam achatadas e sem halo central — NUNCA pesquise esferócitos na ponta final da lâmina!",
    clinical: "Esferocitose Hereditária ou Anemia Hemolítica Autoimune (AHAI — pedir Coombs Direto e Reticulócitos!) ou incompatibilidade ABO neonatal.",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de esferócitos">
      <rect width="220" height="160" rx="12" fill="#fdf6f6"/>
      <circle cx="65" cy="75" r="26" fill="#f09c9c" stroke="#b84b4b" stroke-width="2"/>
      <circle cx="65" cy="75" r="11" fill="#fdf4f4"/>
      <text x="65" y="116" font-size="9" text-anchor="middle" fill="#555">Hemácia normal</text>
      <circle cx="145" cy="62" r="17" fill="#b82525" stroke="#7a1111" stroke-width="2"/>
      <circle cx="172" cy="88" r="16" fill="#b82525" stroke="#7a1111" stroke-width="2"/>
      <text x="158" y="122" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#7a1111">Menor • Densa • Sem halo</text>
      <text x="110" y="148" font-size="10" font-weight="bold" text-anchor="middle" fill="#7a1111">CHCM frequentemente &gt; 36 g/dL</text>
    </svg>`
  },
  {
    id: "hem_dacrocyte",
    category: "Hematologia",
    subcategory: "Série Vermelha",
    name: "Dacriócitos (Hemácias em Lágrima / Gota)",
    stain: "Panótico / Giemsa — 100x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/hem_dacrocyte.jpg",
    features: [
      "Formato de gota d'água, lágrima ou raquete com UMA única cauda afilada/arredondada.",
      "Verdadeiros dacriócitos apontam as caudas em DIREÇÕES VARIADAS pelo campo."
    ],
    dontConfuse: "Artefato de extensão da lâmina: quando todas as 'gotas' apontam exatamente para o mesmo lado paralelo ao arraste, foi força excessiva na extensora!",
    clinical: "Mielofibrose primária / metaplasia mieloide, infiltração tumoral da medula óssea (reação leucoeritroblástica), talassemias maiores e anemias megaloblásticas intensas.",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de dacriócitos">
      <rect width="220" height="160" rx="12" fill="#fdf6f6"/>
      <path d="M 70 40 C 86 65, 95 78, 95 92 A 24 24 0 1 1 47 92 C 47 78, 56 65, 70 40 Z" fill="#e26464" stroke="#992626" stroke-width="2"/>
      <path d="M 175 95 C 152 84, 140 76, 130 76 A 21 21 0 1 0 130 118 C 140 118, 152 108, 175 95 Z" fill="#e26464" stroke="#992626" stroke-width="2"/>
      <text x="110" y="146" font-size="10" font-weight="bold" text-anchor="middle" fill="#8f1d1d">Caudas apontando em direções diversas</text>
    </svg>`
  },
  {
    id: "hem_hyperseg",
    category: "Hematologia",
    subcategory: "Série Branca / Plaquetas",
    name: "Neutrófilo Hipersegmentado (Pleocariócito)",
    stain: "Panótico / Giemsa — 100x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/hem_hyperseg.jpg",
    features: [
      "Neutrófilo com 6 ou mais lóbulos nucleares bem separados por filamento fino (OU ≥ 5% dos neutrófilos com 5 lóbulos).",
      "Frequentemente acompanhado de macro-ovalócitos (VCM > 105–115 fL)."
    ],
    dontConfuse: "Neutrófilo normal tem 3 a 4 lóbulos.",
    clinical: "Sinal precoce e clássico de Anemia Megaloblástica (deficiência de Vitamina B12 ou Ácido Fólico — muito comum em idosos, gastrectomizados/bariátricos e uso crônico de metformina/omeprazol na UBS!).",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de neutrófilo hipersegmentado">
      <rect width="220" height="160" rx="12" fill="#f7f5fc"/>
      <circle cx="110" cy="76" r="46" fill="#f2d7e8" stroke="#c08bb0" stroke-width="2"/>
      <g fill="#5c2d91" stroke="#3c1a63" stroke-width="1.5">
        <circle cx="84" cy="60" r="10"/><circle cx="104" cy="48" r="9.5"/><circle cx="128" cy="52" r="10"/>
        <circle cx="138" cy="75" r="9.5"/><circle cx="124" cy="96" r="10"/><circle cx="98" cy="98" r="9.5"/>
        <circle cx="78" cy="83" r="9"/>
      </g>
      <path d="M84 60 L104 48 L128 52 L138 75 L124 96 L98 98 L78 83" fill="none" stroke="#3c1a63" stroke-width="2"/>
      <text x="110" y="145" font-size="10" font-weight="bold" text-anchor="middle" fill="#4b2178">≥ 6 lóbulos nucleares (+ Macro-ovalócitos)</text>
    </svg>`
  },
  {
    id: "hem_reactive_lymph",
    category: "Hematologia",
    subcategory: "Série Branca / Plaquetas",
    name: "Linfócito Reativo (Antigo 'Atípico')",
    stain: "Panótico / Giemsa — 100x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/hem_reactive_lymph.jpg",
    features: [
      "Célula grande, pleomórfica (varia de formato na mesma lâmina).",
      "Citoplasma abundante, basofílico (azulado principalmente nas bordas), que SE MOLDA ('abraça') ao contorno das hemácias vizinhas ('saia de bailarina').",
      "Cromatina mais condensada/heterogênea que a de um blasto."
    ],
    dontConfuse: "Blastos leucêmicos (blastos são monomórficos, têm pouco citoplasma, NÃO abraçam hemácias, têm cromatina fina rendada e nucléolos evidentes!).",
    clinical: "Quadros virais agudos na UBS: DENGUE (muito frequente na forma linfoplasmocitoide azul intensa!), Mononucleose (EBV), Citomegalovírus (CMV), Toxoplasmose aguda e viroses infantis. Padronização ICSH/PNCQ: relatar como 'Linfócitos reativos'.",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de linfócito reativo">
      <rect width="220" height="160" rx="12" fill="#f5f8fd"/>
      <circle cx="52" cy="54" r="19" fill="#eb7a7a"/><circle cx="168" cy="58" r="19" fill="#eb7a7a"/><circle cx="162" cy="108" r="19" fill="#eb7a7a"/>
      <path d="M 68 64 C 82 36, 134 34, 150 54 C 142 68, 146 88, 144 98 C 122 118, 72 116, 62 92 C 74 82, 74 72, 68 64 Z" fill="#8bb8e8" stroke="#2c6cb0" stroke-width="2.5"/>
      <ellipse cx="105" cy="76" rx="24" ry="20" fill="#4f2b7f"/>
      <text x="110" y="145" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#1e4f8a">Borda basofílica moldando as hemácias</text>
    </svg>`
  },
  {
    id: "hem_blast_auer",
    category: "Hematologia",
    subcategory: "Série Branca / Plaquetas",
    name: "Blasto Leucêmico com Bastonete de Auer",
    stain: "Panótico / Giemsa — 100x",
    urgency: "Crítico / Alerta",
    photo: "assets/atlas/photos/hem_blast_auer.jpg",
    features: [
      "Alta relação núcleo/citoplasma (núcleo ocupa quase toda a célula).",
      "Cromatina nuclear FINA, FROUXA, delicada ('aspecto rendado ou aveludado').",
      "Presença de 1 a 4 NUCLÉOLOS claros bem visíveis dentro do núcleo.",
      "Bastonete de Auer (agulha/bastão azurofílico vermelho-arroxeado no citoplasma): patognomônico de Leucemia Mieloide Aguda!"
    ],
    dontConfuse: "Linfócito reativo viral! Na dúvida em paciente com anemia + plaquetopenia + febre, NUNCA libere como virose sem revisão cuidadosa!",
    clinical: "VALOR CRÍTICO ABSOLUTO! Suspeita de Leucemia Aguda (atenção máxima se houver numerosos bastonetes de Auer empilhados = célula de Faggot na Leucemia Promielocítica Aguda - LPA, emergência hemorrágica!). Comunicar médico imediatamente!",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de mieloblasto com bastonete de Auer">
      <rect width="220" height="160" rx="12" fill="#fcf5f8"/>
      <circle cx="105" cy="75" r="44" fill="#b8d0eb" stroke="#5b82b0" stroke-width="2"/>
      <circle cx="100" cy="74" r="33" fill="#7c52a5" stroke="#4d2c73" stroke-width="1.5"/>
      <circle cx="90" cy="64" r="6" fill="#cbb2e6"/><circle cx="112" cy="80" r="5" fill="#cbb2e6"/>
      <line x1="133" y1="62" x2="143" y2="88" stroke="#c9184a" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="142" y1="74" x2="175" y2="55" stroke="#222" stroke-width="1.2"/>
      <text x="177" y="53" font-size="9" font-weight="bold" fill="#c9184a">Auer</text>
      <line x1="88" y1="62" x2="45" y2="40" stroke="#222" stroke-width="1.2"/>
      <text x="43" y="37" font-size="9" font-weight="bold" text-anchor="end" fill="#4d2c73">Nucléolos</text>
      <text x="110" y="145" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#8f1d1d">Cromatina frouxa + Nucléolos + Bastonete Auer</text>
    </svg>`
  },
  {
    id: "hem_nrbc",
    category: "Hematologia",
    subcategory: "Série Vermelha",
    name: "Eritroblasto Ortocromático (NRBC)",
    stain: "Panótico / Giemsa — 100x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/hem_nrbc.jpg",
    features: [
      "Tamanho similar ao de uma hemácia ou pequeno linfócito.",
      "Núcleo pequeno, perfeitamente REDONDO, extremamente denso/picnótico ('pingo de tinta nanquim roxo-escuro'), muitas vezes excêntrico (saindo da célula).",
      "Citoplasma róseo-acinzentado (hemoglobinizado igual às hemácias ao redor!)."
    ],
    dontConfuse: "Linfócito pequeno maduro (o linfócito tem halo citoplasmático AZUL-CLARO e cromatina grumosa, não rosa-hemoglobina com núcleo nanquim!).",
    clinical: "ELEVA FALSAMENTE OS LEUCÓCITOS nos contadores de 3 partes! Se contar ≥ 5 eritroblastos/100 leucócitos, aplique obrigatoriamente a Fórmula de Correção: WBC real = (WBC aparelho × 100) / (100 + Eritroblastos).",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de eritroblasto">
      <rect width="220" height="160" rx="12" fill="#fdf6f6"/>
      <circle cx="85" cy="76" r="28" fill="#e88d8d" stroke="#b34747" stroke-width="2"/>
      <circle cx="93" cy="72" r="13" fill="#240b36"/>
      <text x="110" y="132" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#240b36">Núcleo picnótico ("pingo nanquim") + Citoplasma róseo</text>
      <text x="110" y="148" font-size="9" font-weight="bold" text-anchor="middle" fill="#b34747">Corrigir Leucócitos se ≥ 5 / 100 WBC!</text>
    </svg>`
  },
  {
    id: "hem_rouleaux",
    category: "Hematologia",
    subcategory: "Série Vermelha",
    name: "Rouleaux Eritrocitário vs. Crioaglutinina",
    stain: "Panótico / Giemsa — 100x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/hem_rouleaux.jpg",
    features: [
      "Rouleaux: Hemácias empilhadas face a face como 'pilhas de moedas' organizadas (causado por excesso de proteínas plasmáticas / fibrinogênio / gamaglobulinas que anulam o potencial Zeta).",
      "Aglutinação (Crioaglutinina): Cachos desorganizados em grumos tridimensionais irregulares + CHCM > 36,5 g/dL!"
    ],
    dontConfuse: "Área grossa da cabeça da lâmina (onde sempre há empilhamento falso — avalie somente na zona de monocamada!).",
    clinical: "Rouleaux verdadeiro + VHS > 100 mm/1ªh + anemia + dor óssea/insuficiência renal em idoso na UBS = forte suspeita de Mieloma Múltiplo! Já grumos desorganizados com CHCM alto = aquecer EDTA a 37 °C por 20 min.",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de rouleaux vs aglutinação">
      <rect width="220" height="160" rx="12" fill="#fdf6f6"/>
      <g fill="#e06666" stroke="#8f1d1d" stroke-width="1.5">
        <ellipse cx="45" cy="55" rx="18" ry="8"/><ellipse cx="45" cy="67" rx="18" ry="8"/>
        <ellipse cx="45" cy="79" rx="18" ry="8"/><ellipse cx="45" cy="91" rx="18" ry="8"/>
      </g>
      <text x="45" y="122" font-size="9" font-weight="bold" text-anchor="middle" fill="#333">Rouleaux (Moedas)</text>
      <g fill="#d14747" stroke="#7a1111" stroke-width="1.5">
        <circle cx="145" cy="62" r="14"/><circle cx="162" cy="58" r="14"/><circle cx="154" cy="76" r="14"/>
        <circle cx="172" cy="75" r="14"/><circle cx="140" cy="84" r="14"/>
      </g>
      <text x="158" y="122" font-size="9" font-weight="bold" text-anchor="middle" fill="#7a1111">Aglutinação (37 °C!)</text>
    </svg>`
  },
  {
    id: "hem_platelet_clump",
    category: "Hematologia",
    subcategory: "Série Branca / Plaquetas",
    name: "Agregados Plaquetários por EDTA (Pseudotrombocitopenia)",
    stain: "Panótico / Giemsa — 40x e 100x (Borda/Franja)",
    urgency: "Artefato",
    photo: null,
    features: [
      "Cachos/grumos roxos de dezenas de plaquetas aderidas entre si (especialmente nas bordas laterais e na franja final do esfregaço!).",
      "Variante: Satelitismo plaquetário (plaquetas formando uma 'coroa/roseta' grudada ao redor dos neutrófilos!)."
    ],
    dontConfuse: "Plaquetopenia verdadeira (PTI ou Dengue grave), na qual a lâmina está realmente vazia de plaquetas e sem nenhum grumo na franja!",
    clinical: "ARTEFATO PRÉ-ANALÍTICO CRÍTICO! Nunca libere a contagem baixa do aparelho! Solicite recoleta em tubo Azul (Citrato de Sódio 3,2%), passe imediatamente e multiplique as plaquetas por 1,1.",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de agregados plaquetários">
      <rect width="220" height="160" rx="12" fill="#f7f5fc"/>
      <circle cx="48" cy="78" r="21" fill="#ec8c8c"/><circle cx="175" cy="65" r="21" fill="#ec8c8c"/>
      <g fill="#6a2c91" stroke="#3c1357" stroke-width="1">
        <circle cx="102" cy="66" r="5"/><circle cx="111" cy="63" r="5.5"/><circle cx="118" cy="70" r="5"/>
        <circle cx="106" cy="75" r="6"/><circle cx="95" cy="73" r="5"/><circle cx="114" cy="79" r="5.5"/>
        <circle cx="124" cy="77" r="4.5"/><circle cx="101" cy="84" r="5"/><circle cx="110" cy="88" r="4.5"/>
        <circle cx="92" cy="82" r="4.5"/><circle cx="121" cy="62" r="4.5"/>
      </g>
      <text x="110" y="128" font-size="10" font-weight="bold" text-anchor="middle" fill="#6a2c91">Grumo Plaquetário na Franja</text>
      <text x="110" y="145" font-size="9" font-weight="bold" text-anchor="middle" fill="#b32424">Recoletar em Citrato Azul (× 1,1)</text>
    </svg>`
  },

  // ==================== URINÁLISE ====================
  {
    id: "uri_caox",
    category: "Urinálise",
    subcategory: "Cristais Urinários",
    name: "Cristais de Oxalato de Cálcio",
    stain: "Sedimento Urinário a Fresco — 40x (pH Ácido / Neutro)",
    urgency: "Comensal / Fisiológico",
    photo: "assets/atlas/photos/uri_caox.jpg",
    features: [
      "Forma Dihidratada (clássica): Octaedros incolores e refringentes com linhas diagonais cruzadas ('ENVELOPE DE CARTA').",
      "Forma Monoidratada: Ovoides ou em formato de haltere/biscoito."
    ],
    dontConfuse: "A forma monoidratada ovoide pode lembrar hemácias! Teste do ácido acético 2%: lisa hemácias, mas NÃO dissolve oxalato de cálcio.",
    clinical: "Comum em urinas normais ácidas/neutras (após tomate, espinafre, chocolate, vitamina C). Patológico se associado a litíase renal recorrente ou, em quantidade maciça aguda com insuficiência renal, intoxicação por etilenoglicol.",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de cristal de oxalato de cálcio">
      <rect width="220" height="160" rx="12" fill="#f9fbf2"/>
      <g fill="#eef6fc" stroke="#2c5e8a" stroke-width="2">
        <rect x="46" y="42" width="56" height="56" transform="rotate(6 74 70)"/>
        <line x1="46" y1="42" x2="102" y2="98" transform="rotate(6 74 70)"/>
        <line x1="102" y1="42" x2="46" y2="98" transform="rotate(6 74 70)"/>
        <ellipse cx="162" cy="72" rx="22" ry="13"/>
      </g>
      <text x="74" y="122" font-size="9" font-weight="bold" text-anchor="middle" fill="#2c5e8a">Dihidratado ("Envelope")</text>
      <text x="162" y="122" font-size="9" font-weight="bold" text-anchor="middle" fill="#2c5e8a">Monoidratado (Oval)</text>
      <text x="110" y="146" font-size="9.5" text-anchor="middle" fill="#555">Urina Ácida ou Neutra (pH 5,0 – 7,0)</text>
    </svg>`
  },
  {
    id: "uri_struvite",
    category: "Urinálise",
    subcategory: "Cristais Urinários",
    name: "Fosfato Triplo / Estruvita (Fosfato Amoníaco Magnesiano)",
    stain: "Sedimento Urinário a Fresco — 40x (pH Alcalino ≥ 7,0)",
    urgency: "Patológico",
    photo: "assets/atlas/photos/uri_struvite.jpg",
    features: [
      "Prismas retangulares incolores tridimensionais com bordas oblíquas — formato clássico de 'TAMPA DE CAIXÃO'!",
      "Dissolvem facilmente com ácido acético."
    ],
    dontConfuse: "Placas de colesterol (são planas, finas, com canto chanfrado em urina ácida e proteinúria maciça).",
    clinical: "Urina ALCALINA (pH 7,5 a 9,0)! Se acompanhado de leucocitúria e bacteriúria em urina recém-colhida, aponta fortemente ITU por bactéria produtora de UREASE (Proteus mirabilis, Klebsiella, Corynebacterium urealyticum — cálculos coraliformes!). Se sem leucócitos, cuidado com urina velha que ficou > 2h fora da geladeira!",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de cristal de fosfato triplo">
      <rect width="220" height="160" rx="12" fill="#f4f8fb"/>
      <g fill="#e6f2ff" stroke="#1d4e78" stroke-width="2">
        <rect x="45" y="42" width="130" height="62" rx="2"/>
        <polygon points="68,56 152,56 152,90 68,90" fill="#f5faff"/>
        <line x1="45" y1="42" x2="68" y2="56"/><line x1="175" y1="42" x2="152" y2="56"/>
        <line x1="45" y1="104" x2="68" y2="90"/><line x1="175" y1="104" x2="152" y2="90"/>
      </g>
      <text x="110" y="130" font-size="10" font-weight="bold" text-anchor="middle" fill="#1d4e78">Prisma em "Tampa de Caixão"</text>
      <text x="110" y="147" font-size="9" text-anchor="middle" fill="#555">Urina Alcalina (pH ≥ 7,5) • Checar Proteus / Urease</text>
    </svg>`
  },
  {
    id: "uri_uric",
    category: "Urinálise",
    subcategory: "Cristais Urinários",
    name: "Cristais de Ácido Úrico",
    stain: "Sedimento Urinário a Fresco — 40x (pH Ácido ≤ 6,0)",
    urgency: "Comensal / Fisiológico",
    photo: "assets/atlas/photos/uri_uric.jpg",
    features: [
      "Cor natural AMARELO-ÂMBAR / DOURADA / CASTANHA.",
      "Polimórficos: losangos (diamantes), pedras de amolar, barris ou rosetas de vários cristais agrupados."
    ],
    dontConfuse: "Cristais de Cistina! Cistina é SEMPRE INCOLOR e tem 6 lados iguais (hexágono regular); ácido úrico é amarelado e geralmente tem 4 lados (losango)!",
    clinical: "Exclusivo de urina ÁCIDA (pH 5,0–5,5). Pode ser normal em urina concentrada ou elevado em gota, dieta rica em purinas, litíase úrica e síndrome de lise tumoral.",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de cristais de ácido úrico">
      <rect width="220" height="160" rx="12" fill="#fdfaf0"/>
      <polygon points="65,38 98,74 65,110 32,74" fill="#e9b949" stroke="#9c6b0c" stroke-width="2"/>
      <g fill="#e9b949" stroke="#9c6b0c" stroke-width="1.6" transform="translate(155,74)">
        <ellipse rx="24" ry="8" transform="rotate(0)"/>
        <ellipse rx="24" ry="8" transform="rotate(60)"/>
        <ellipse rx="24" ry="8" transform="rotate(120)"/>
      </g>
      <text x="65" y="128" font-size="9" font-weight="bold" text-anchor="middle" fill="#8a5d07">Losango / Diamante</text>
      <text x="155" y="128" font-size="9" font-weight="bold" text-anchor="middle" fill="#8a5d07">Roseta Âmbar</text>
      <text x="110" y="147" font-size="9.5" text-anchor="middle" fill="#555">Urina Ácida (pH ≤ 5,5) • Cor amarelo-ouro</text>
    </svg>`
  },
  {
    id: "uri_cystine",
    category: "Urinálise",
    subcategory: "Cristais Urinários",
    name: "Cristais de Cistina (SEMPRE PATOLÓGICO!)",
    stain: "Sedimento Urinário a Fresco — 40x (pH Ácido)",
    urgency: "Crítico / Alerta",
    photo: "assets/atlas/photos/uri_cystine.jpg",
    features: [
      "Placas HEXAGONAIS regulares perfeitas (6 lados iguais, como anel benzênico), INCOLORES e altamente refringentes.",
      "Frequentemente aparecem sobrepostas/laminadas umas sobre as outras."
    ],
    dontConfuse: "Ácido úrico raro hexagonal (ácido úrico tem tom amarelado e birrefringência forte; cistina é totalmente incolor!).",
    clinical: "SEMPRE PATOLÓGICO! Diagnóstico de Cistinúria (defeito hereditário no transporte tubular renal de aminoácidos dibásicos causando cálculos renais graves desde a infância/juventude). Destacar no laudo!",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de cristal de cistina">
      <rect width="220" height="160" rx="12" fill="#f5f9fc"/>
      <polygon points="95,36 125,53 125,88 95,105 65,88 65,53" fill="#ffffff" stroke="#2f6690" stroke-width="2.4"/>
      <polygon points="125,52 152,67 152,98 125,113 98,98 98,67" fill="#ffffff" fill-opacity="0.82" stroke="#2f6690" stroke-width="2.2"/>
      <text x="110" y="132" font-size="10" font-weight="bold" text-anchor="middle" fill="#b32424">Hexágono Perfeito Incolor (6 lados)</text>
      <text x="110" y="148" font-size="9" font-weight="bold" text-anchor="middle" fill="#2f6690">Cistinúria — Sempre Patológico!</text>
    </svg>`
  },
  {
    id: "uri_cholesterol",
    category: "Urinálise",
    subcategory: "Cristais Urinários",
    name: "Cristais de Colesterol (Patológico)",
    stain: "Sedimento Urinário a Fresco — 40x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/uri_cholesterol.jpg",
    features: [
      "Placas retangulares grandes, planas e transparentes com UM OU MAIS CANTOS CHANFRADOS ('recorte em degrau na quina')."
    ],
    dontConfuse: "Lamínula quebrada/lasca de vidro (o colesterol sempre aparece acompanhado de proteinúria +++/++++, gotículas de gordura oval e cilindros graxos!).",
    clinical: "Síndrome Nefrótica (proteinúria maciça > 3,5 g/dia, hipoalbuminemia, edema e dislipidemia).",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de cristal de colesterol">
      <rect width="220" height="160" rx="12" fill="#f6f9fb"/>
      <polygon points="55,38 140,38 140,56 162,56 162,106 55,106" fill="#ffffff" stroke="#355c7d" stroke-width="2.2"/>
      <circle cx="151" cy="47" r="13" fill="none" stroke="#c9184a" stroke-dasharray="3,2" stroke-width="1.6"/>
      <text x="110" y="130" font-size="10" font-weight="bold" text-anchor="middle" fill="#355c7d">Placa Retangular com Canto Chanfrado</text>
      <text x="110" y="147" font-size="9" text-anchor="middle" fill="#c9184a">Síndrome Nefrótica (Proteinúria +++)</text>
    </svg>`
  },
  {
    id: "uri_biurate",
    category: "Urinálise",
    subcategory: "Cristais Urinários",
    name: "Cristais de Biurato de Amônio",
    stain: "Sedimento Urinário a Fresco — 40x (pH Alcalino)",
    urgency: "Comensal / Fisiológico",
    photo: "assets/atlas/photos/uri_biurate.jpg",
    features: [
      "Esferas marrom-amareladas escuras recobertas por espículas/projeções irregulares ('maçã espinhosa' ou 'ouriço')."
    ],
    dontConfuse: "Cristais de Leucina (a leucina aparece em urina ÁCIDA de hepatopatas graves, tem anéis concêntricos lisos e NÃO tem espículas pontudas!).",
    clinical: "Quase sempre indica urina ALCALINA ENVELHECIDA (fermentação bacteriana formando amônia em amostra que demorou > 2h fora da geladeira!).",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de biurato de amônio">
      <rect width="220" height="160" rx="12" fill="#fbf8f1"/>
      <g stroke="#6b440a" stroke-width="2.5" stroke-linecap="round">
        <line x1="110" y1="36" x2="110" y2="110"/><line x1="73" y1="73" x2="147" y2="73"/>
        <line x1="83" y1="47" x2="137" y2="99"/><line x1="137" y1="47" x2="83" y2="99"/>
      </g>
      <circle cx="110" cy="73" r="24" fill="#b07d2b" stroke="#6b440a" stroke-width="2"/>
      <text x="110" y="135" font-size="10" font-weight="bold" text-anchor="middle" fill="#6b440a">"Maçã Espinhosa" Marrom-Amarelada</text>
      <text x="110" y="150" font-size="9" text-anchor="middle" fill="#555">Urina alcalina / amostra envelhecida</text>
    </svg>`
  },
  {
    id: "uri_hyaline_cast",
    category: "Urinálise",
    subcategory: "Cilindros e Células",
    name: "Cilindro Hialino",
    stain: "Sedimento a Fresco — 10x e 40x (Condensador Baixo / Pouca Luz!)",
    urgency: "Comensal / Fisiológico",
    photo: "assets/atlas/photos/uri_hyaline_cast.jpg",
    features: [
      "Molde cilíndrico totalmente transparente, incolor, homogêneo, de lados paralelos e extremidades arredondadas.",
      "Baixíssimo índice de refração: SE O CONDENSADOR ESTIVER ALTO E A LUZ FORTE, VOCÊ NÃO ENXERGA!"
    ],
    dontConfuse: "Filamentos de muco (o muco é longo, fino, retorcido em fita irregular e pontas desfiadas; o cilindro tem lados paralelos retos e pontas rombas!).",
    clinical: "Formado apenas por mucoproteína de Tamm-Horsfall. Até 0–2/campo (10x) pode ser fisiológico pós-exercício físico, calor/desidratação ou febre; aumentado em nefropatias.",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de cilindro hialino">
      <rect width="220" height="160" rx="12" fill="#eef3f7"/>
      <rect x="35" y="55" width="150" height="38" rx="19" fill="#ffffff" fill-opacity="0.65" stroke="#8aa4bd" stroke-width="2" stroke-dasharray="5,2"/>
      <text x="110" y="125" font-size="10" font-weight="bold" text-anchor="middle" fill="#3a5a78">Transparente • Lados Paralelos • Pontas Rombas</text>
      <text x="110" y="144" font-size="9" font-weight="bold" text-anchor="middle" fill="#b32424">Dica: Abaixar o condensador e fechar o diafragma!</text>
    </svg>`
  },
  {
    id: "uri_granular_cast",
    category: "Urinálise",
    subcategory: "Cilindros e Células",
    name: "Cilindro Granuloso (Fino ou Grosseiro)",
    stain: "Sedimento Urinário a Fresco — 10x e 40x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/uri_granular_cast.jpg",
    features: [
      "Matriz cilíndrica preenchida por grânulos refringentes (finos ou grosseiros/escuros) oriundos da degeneração lisossomal de células tubulares ou leucócitos."
    ],
    dontConfuse: "Agrupamento acidental de fosfato/urato amorfo solto em formato alongado (o cilindro verdadeiro tem contorno/membrana externa nítida!).",
    clinical: "Doença renal parenquimatosa, pielonefrite ou Necrose Tubular Aguda (cilindros granulosos grosseiros marrom-barrentos).",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de cilindro granuloso">
      <rect width="220" height="160" rx="12" fill="#f5f3ef"/>
      <rect x="35" y="52" width="150" height="42" rx="20" fill="#e6dcc8" stroke="#7d6b4d" stroke-width="2"/>
      <g fill="#7d6b4d">
        <circle cx="58" cy="66" r="3"/><circle cx="72" cy="79" r="3.5"/><circle cx="86" cy="64" r="2.5"/><circle cx="100" cy="74" r="4"/>
        <circle cx="115" cy="63" r="3"/><circle cx="128" cy="81" r="3.5"/><circle cx="144" cy="69" r="3"/><circle cx="160" cy="77" r="3.5"/>
        <circle cx="65" cy="74" r="2.5"/><circle cx="112" cy="82" r="2.8"/><circle cx="136" cy="62" r="2.8"/><circle cx="152" cy="82" r="2.5"/>
      </g>
      <text x="110" y="132" font-size="10" font-weight="bold" text-anchor="middle" fill="#5e4e34">Matriz Cilíndrica Repleta de Grânulos</text>
    </svg>`
  },
  {
    id: "uri_heme_cast",
    category: "Urinálise",
    subcategory: "Cilindros e Células",
    name: "Cilindro Hemático (Eritrocitário) vs. Leucocitário",
    stain: "Sedimento Urinário a Fresco — 40x",
    urgency: "Crítico / Alerta",
    photo: "assets/atlas/photos/uri_heme_cast.jpg",
    features: [
      "Cilindro Hemático: Matriz alaranjada/avermelhada contendo hemácias esféricas empacotadas dentro do molde tubular!",
      "Cilindro Leucocitário: Matriz contendo leucócitos polimorfonucleares (núcleos lobulados visíveis dentro do cilindro)."
    ],
    dontConfuse: "Hemácias ou piócitos livres apenas encostados por cima de um filamento de muco!",
    clinical: "Cilindro Hemático = GLOMERULONEFRITE AGUDA (sangramento glomerular — ex.: GNPE pós-estreptocócica infantil ou nefrite lúpica!). Cilindro Leucocitário = PIELONEFRITE AGUDA (infecção renal alta!) ou nefrite intersticial.",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de cilindro hemático e leucocitário">
      <rect width="220" height="160" rx="12" fill="#fcf5f5"/>
      <rect x="20" y="36" width="180" height="34" rx="17" fill="#f7c6c6" stroke="#a63232" stroke-width="2"/>
      <g fill="#d94848" stroke="#851d1d" stroke-width="1.2">
        <circle cx="48" cy="53" r="8"/><circle cx="70" cy="51" r="8"/><circle cx="92" cy="55" r="8"/>
        <circle cx="116" cy="51" r="8"/><circle cx="140" cy="54" r="8"/><circle cx="164" cy="52" r="8"/>
      </g>
      <text x="110" y="84" font-size="9" font-weight="bold" text-anchor="middle" fill="#851d1d">Hemático → Glomerulonefrite!</text>
      <rect x="20" y="96" width="180" height="34" rx="17" fill="#e8eef5" stroke="#486581" stroke-width="2"/>
      <g fill="#cbd5e1" stroke="#334e68" stroke-width="1.2">
        <circle cx="52" cy="113" r="9"/><circle cx="88" cy="113" r="9"/><circle cx="124" cy="113" r="9"/><circle cx="160" cy="113" r="9"/>
      </g>
      <g fill="#334e68">
        <circle cx="50" cy="111" r="2.5"/><circle cx="55" cy="115" r="2.5"/>
        <circle cx="86" cy="111" r="2.5"/><circle cx="91" cy="115" r="2.5"/>
        <circle cx="122" cy="111" r="2.5"/><circle cx="127" cy="115" r="2.5"/>
        <circle cx="158" cy="111" r="2.5"/><circle cx="163" cy="115" r="2.5"/>
      </g>
      <text x="110" y="146" font-size="9" font-weight="bold" text-anchor="middle" fill="#334e68">Leucocitário → Pielonefrite!</text>
    </svg>`
  },
  {
    id: "uri_fatty_cast",
    category: "Urinálise",
    subcategory: "Cilindros e Células",
    name: "Cilindro Graxo (Adiposo) e Leveduras vs. Hemácias",
    stain: "Sedimento Urinário a Fresco — 40x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/uri_fatty_cast.jpg",
    features: [
      "Cilindro Graxo: Gotículas lipídicas altamente refringentes/brilhantes dentro do cilindro (formam 'Cruz de Malta' sob luz polarizada).",
      "Diferencial diário (Candida vs. Hemácia): Leveduras são ovoides, têm brotamento (gemulação) e NÃO lisam com ácido acético 2%!"
    ],
    dontConfuse: "Confundir Candida (comum em mulheres e diabéticos com glicosúria!) com hematúria quando a tira deu Sangue Negativo!",
    clinical: "Cilindros graxos / corpos ovais gordurosos = Síndrome Nefrótica. Leveduras (Candida spp.) = candidíase vulvovaginal ou ITU fúngica (diabéticos/sondados).",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diferenciação entre hemácia e levedura na urina">
      <rect width="220" height="160" rx="12" fill="#f7fafc"/>
      <circle cx="62" cy="68" r="18" fill="#f8d7da" stroke="#b02a37" stroke-width="2"/>
      <circle cx="62" cy="68" r="9" fill="#fdf2f3" stroke="#b02a37" stroke-width="1" stroke-dasharray="2,2"/>
      <text x="62" y="108" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#b02a37">Hemácia (Lisa c/ Ác. Acético)</text>
      <ellipse cx="152" cy="74" rx="14" ry="18" fill="#e6f4ea" stroke="#1e7e34" stroke-width="2.2"/>
      <ellipse cx="164" cy="54" rx="7" ry="9" fill="#e6f4ea" stroke="#1e7e34" stroke-width="2.2"/>
      <text x="156" y="108" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#1e7e34">Levedura (Brotamento!)</text>
      <text x="110" y="144" font-size="9" text-anchor="middle" fill="#444">Ácido Acético 2%: dissolve hemácias e preserva Candida</text>
    </svg>`
  },

  // ==================== PARASITOLOGIA ====================
  {
    id: "par_giardia",
    category: "Parasitologia",
    subcategory: "Protozoários (Cistos)",
    name: "Cisto de Giardia duodenalis (lamblia)",
    stain: "Lugol Parasitológico — 40x (Faust / HPJ)",
    urgency: "Patológico",
    photo: "assets/atlas/photos/par_giardia.jpg",
    features: [
      "Oval / elipsoide (8 a 12 µm), parede cística lisa e bem destacada (às vezes com discreto halo de retração).",
      "2 a 4 pequenos núcleos concentrados em um dos polos.",
      "Axonemas longitudinais ('risco no meio') e corpos parabasais/medianos curvos."
    ],
    dontConfuse: "Leveduras grandes ou cisto de Endolimax nana (Endolimax não tem axonema longitudinal nem corpos medianos!).",
    clinical: "Giardíase (diarreia aquosa/esteatorreica, dor epigástrica, má absorção e déficit ponderal em crianças de creche!). Eliminação é intermitente: pedir 3 amostras em dias alternados (MIF) aumenta a positividade de ~50% para > 85%!",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de cisto de Giardia">
      <rect width="220" height="160" rx="12" fill="#fdf8ec"/>
      <ellipse cx="110" cy="72" rx="34" ry="46" fill="#f3d58d" stroke="#7a5311" stroke-width="3"/>
      <ellipse cx="110" cy="72" rx="29" ry="41" fill="none" stroke="#9e7222" stroke-width="1"/>
      <circle cx="98" cy="48" r="6" fill="#fff3d1" stroke="#634108" stroke-width="1.5"/><circle cx="98" cy="48" r="2" fill="#634108"/>
      <circle cx="122" cy="48" r="6" fill="#fff3d1" stroke="#634108" stroke-width="1.5"/><circle cx="122" cy="48" r="2" fill="#634108"/>
      <circle cx="100" cy="64" r="5.5" fill="#fff3d1" stroke="#634108" stroke-width="1.5"/><circle cx="100" cy="64" r="2" fill="#634108"/>
      <circle cx="120" cy="64" r="5.5" fill="#fff3d1" stroke="#634108" stroke-width="1.5"/><circle cx="120" cy="64" r="2" fill="#634108"/>
      <line x1="108" y1="36" x2="108" y2="108" stroke="#634108" stroke-width="1.8"/>
      <line x1="112" y1="36" x2="112" y2="108" stroke="#634108" stroke-width="1.8"/>
      <path d="M 96 84 Q 110 94 124 82" fill="none" stroke="#634108" stroke-width="2.5" stroke-linecap="round"/>
      <text x="110" y="142" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#634108">Oval • 2–4 núcleos • Axonema central</text>
    </svg>`
  },
  {
    id: "par_ehist",
    category: "Parasitologia",
    subcategory: "Protozoários (Cistos)",
    name: "Cisto do Complexo Entamoeba histolytica / E. dispar",
    stain: "Lugol Parasitológico — 40x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/par_ehist.jpg",
    features: [
      "Esférico (10 a 15 µm — menor que E. coli).",
      "1 a 4 núcleos (JAMAIS mais que 4!), cromatina periférica fina e regular ('colar de contas') e CARIOSSOMA PEQUENO E CENTRAL!",
      "Cistos jovens podem exibir corpos cromatoides em 'bastonete com extremidades arredondadas (charuto)'."
    ],
    dontConfuse: "Entamoeba coli (E. coli tem 5 a 8 núcleos no cisto maduro e cariossoma excêntrico!).",
    clinical: "Liberar no laudo como: 'Cistos do complexo Entamoeba histolytica/Entamoeba dispar' (pois são morfologicamente idênticos ao microscópio óptico, exceto se observado trofozoíto com eritrofagocitose em fezes disentéricas frescas!).",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de cisto de Entamoeba histolytica">
      <rect width="220" height="160" rx="12" fill="#fdf8ec"/>
      <circle cx="110" cy="70" r="38" fill="#f3d58d" stroke="#7a5311" stroke-width="2.8"/>
      <g fill="#fff5d6" stroke="#634108" stroke-width="1.8" stroke-dasharray="2,1.2">
        <circle cx="95" cy="55" r="9"/><circle cx="124" cy="57" r="9"/>
        <circle cx="97" cy="82" r="9"/><circle cx="122" cy="84" r="9"/>
      </g>
      <g fill="#4f3204">
        <circle cx="95" cy="55" r="2"/><circle cx="124" cy="57" r="2"/>
        <circle cx="97" cy="82" r="2"/><circle cx="122" cy="84" r="2"/>
      </g>
      <rect x="92" y="94" width="28" height="6" rx="3" fill="#7a5311"/>
      <text x="110" y="129" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#8f1d1d">Máximo 4 núcleos • Cariossoma CENTRAL</text>
      <text x="110" y="145" font-size="9" text-anchor="middle" fill="#555">Corpo cromatoide de pontas rombas ("charuto")</text>
    </svg>`
  },
  {
    id: "par_ecoli",
    category: "Parasitologia",
    subcategory: "Protozoários (Cistos)",
    name: "Cisto de Entamoeba coli ( e Comensais: E. nana / I. bütschlii)",
    stain: "Lugol Parasitológico — 40x",
    urgency: "Comensal / Fisiológico",
    photo: "assets/atlas/photos/par_ecoli.jpg",
    features: [
      "Entamoeba coli: Esférico grande (15–25 µm), 5 a 8 NÚCLEOS (focar subindo e descendo o micrométrico!) com CARIOSSOMA EXCÊNTRICO e cromatina periférica irregular.",
      "Endolimax nana: Pequeno oval (6–9 µm), 4 núcleos em 'borrão' refringente.",
      "Iodamoeba bütschlii: 1 núcleo + enorme vacúolo de glicogênio marrom-escuro intenso no Lugol!"
    ],
    dontConfuse: "Não parar de contar no 4º núcleo sem girar o micrométrico (os outros 3–4 núcleos da E. coli estão em outro plano focal!).",
    clinical: "Amebas COMENSAIS (não causam doença invasiva e não exigem metronidazol na ausência de sintomas/outros patógenos), mas DEVEM constar no laudo como marcadores de ingestão de água/alimentos com contaminação fecal!",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparativo E. coli vs Iodamoeba">
      <rect width="220" height="160" rx="12" fill="#fdf8ec"/>
      <circle cx="72" cy="70" r="40" fill="#edd08a" stroke="#7a5311" stroke-width="2.6"/>
      <g fill="#fff5d6" stroke="#634108" stroke-width="1.6">
        <circle cx="56" cy="50" r="7"/><circle cx="82" cy="46" r="7"/><circle cx="96" cy="64" r="7"/>
        <circle cx="50" cy="72" r="7"/><circle cx="73" cy="69" r="7"/><circle cx="90" cy="87" r="7"/>
        <circle cx="64" cy="91" r="7"/>
      </g>
      <g fill="#4f3204">
        <circle cx="59" cy="48" r="2"/><circle cx="85" cy="48" r="2"/><circle cx="94" cy="67" r="2"/>
        <circle cx="48" cy="74" r="2"/><circle cx="76" cy="67" r="2"/><circle cx="92" cy="89" r="2"/>
        <circle cx="62" cy="93" r="2"/>
      </g>
      <text x="72" y="128" font-size="9" font-weight="bold" text-anchor="middle" fill="#634108">E. coli (5–8 núcleos)</text>
      <circle cx="166" cy="72" r="28" fill="#edd08a" stroke="#7a5311" stroke-width="2.4"/>
      <ellipse cx="162" cy="77" rx="16" ry="14" fill="#7c2d12"/>
      <circle cx="176" cy="55" r="6" fill="#fff5d6" stroke="#634108" stroke-width="1.4"/>
      <text x="166" y="128" font-size="9" font-weight="bold" text-anchor="middle" fill="#7c2d12">Iodamoeba (Vacúolo)</text>
      <text x="110" y="147" font-size="9" text-anchor="middle" fill="#555">Comensais — Relatar no laudo!</text>
    </svg>`
  },
  {
    id: "par_ascaris_fert",
    category: "Parasitologia",
    subcategory: "Helmintos (Ovos e Larvas)",
    name: "Ovo Fértil de Ascaris lumbricoides",
    stain: "HPJ (Hoffman) com Lugol — 10x e 40x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/par_ascaris_fert.jpg",
    features: [
      "Arredondado ou oval largo (~60 × 45 µm), coloração castanho-dourada intensa.",
      "Casca tripla com MEMBRANA EXTERNA MAMILONADA grosseira ('casca esburacada/rugosa') e massa germinativa central única redonda.",
      "Nota: O ovo fértil DECORTICADO perdeu a casca mamilonada externa, ficando liso, mas mantém parede hialina MUITO ESPESSA!"
    ],
    dontConfuse: "Ovo decorticado de Ascaris com ovo de Ancilostomídeo (Ancilostomídeo tem casca finíssima como linha de lápis e vários blastômeros!).",
    clinical: "Ascaridíase (geo-helmintíase muito prevalente em áreas sem saneamento básico).",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de ovo fértil de Ascaris">
      <rect width="220" height="160" rx="12" fill="#fdf8ec"/>
      <ellipse cx="110" cy="72" rx="44" ry="36" fill="#b57624" stroke="#6e4309" stroke-width="4" stroke-dasharray="6,3"/>
      <ellipse cx="110" cy="72" rx="37" ry="29" fill="#e8c27a" stroke="#8a5612" stroke-width="2"/>
      <circle cx="110" cy="72" r="20" fill="#c7953e" stroke="#7a4b0d" stroke-width="1.5"/>
      <text x="110" y="132" font-size="10" font-weight="bold" text-anchor="middle" fill="#6e4309">Membrana Mamilonada + Célula-Ovo Central</text>
    </svg>`
  },
  {
    id: "par_ascaris_infert",
    category: "Parasitologia",
    subcategory: "Helmintos (Ovos e Larvas)",
    name: "Ovo Infértil de Ascaris lumbricoides",
    stain: "HPJ (Hoffman) com Lugol — 10x e 40x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/par_ascaris_infert.jpg",
    features: [
      "Bem mais ALONGADO e grande (~85–95 × 40 µm), formato elíptico/barril irregular.",
      "Casca mamilonada mais fina/irregular e interior totalmente tomado por GRÂNULOS REFRINGENTES AMORFOS desorganizados (sem célula-ovo redonda definida!).",
      "Pesado: NÃO flutua no método de Faust (só aparece no Hoffman/Ritchie!)."
    ],
    dontConfuse: "Detrito vegetal ou célula vegetal preenchida por amido! A parede mamilonada castanha fecha o diagnóstico.",
    clinical: "Significa parasitismo por fêmeas de Ascaris lumbricoides não fecundadas (ou início de postura) — TEM O MESMO VALOR CLÍNICO e exige tratamento igual ao ovo fértil!",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de ovo infértil de Ascaris">
      <rect width="220" height="160" rx="12" fill="#fdf8ec"/>
      <ellipse cx="110" cy="72" rx="58" ry="30" fill="#c2832f" stroke="#6e4309" stroke-width="3.5" stroke-dasharray="5,3"/>
      <ellipse cx="110" cy="72" rx="52" ry="24" fill="#e6c381"/>
      <g fill="#a36c1f">
        <circle cx="76" cy="70" r="6"/><circle cx="92" cy="65" r="7"/><circle cx="90" cy="79" r="6"/>
        <circle cx="108" cy="72" r="8"/><circle cx="125" cy="66" r="7"/><circle cx="124" cy="80" r="6"/>
        <circle cx="142" cy="72" r="7"/>
      </g>
      <text x="110" y="132" font-size="10" font-weight="bold" text-anchor="middle" fill="#6e4309">Alongado • Interior cheio de grânulos amorfos</text>
    </svg>`
  },
  {
    id: "par_trichuris",
    category: "Parasitologia",
    subcategory: "Helmintos (Ovos e Larvas)",
    name: "Ovo de Trichuris trichiura",
    stain: "HPJ (Hoffman) — 10x e 40x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/par_trichuris.jpg",
    features: [
      "Formato inconfundível de 'BARRIL / BANDEJA / BOLA DE FUTEBOL AMERICANO / LIMÃO' (~50 × 22 µm).",
      "Casca lisa espessa castanho-amarelada com DOIS TAMPÕES MUCOIDES POLARES hialinos transparentes nas extremidades!"
    ],
    dontConfuse: "Capillaria spp. (raríssima, tem tampões achatados e casca estriada).",
    clinical: "Tricuríase (comum coinfecção com Ascaris lumbricoides).",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de ovo de Trichuris trichiura">
      <rect width="220" height="160" rx="12" fill="#fdf8ec"/>
      <ellipse cx="56" cy="74" rx="10" ry="9" fill="#eef6fc" stroke="#7a5311" stroke-width="2"/>
      <ellipse cx="164" cy="74" rx="10" ry="9" fill="#eef6fc" stroke="#7a5311" stroke-width="2"/>
      <ellipse cx="110" cy="74" rx="48" ry="25" fill="#c78328" stroke="#6e4209" stroke-width="3"/>
      <ellipse cx="110" cy="74" rx="36" ry="18" fill="#e8be74"/>
      <text x="110" y="132" font-size="10" font-weight="bold" text-anchor="middle" fill="#6e4209">Formato de Barril + 2 Tampões Polares Claros</text>
    </svg>`
  },
  {
    id: "par_hookworm",
    category: "Parasitologia",
    subcategory: "Helmintos (Ovos e Larvas)",
    name: "Ovo de Ancilostomídeo (Ancylostoma / Necator)",
    stain: "HPJ / Faust / Willis — 10x e 40x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/par_hookworm.jpg",
    features: [
      "Oval regular (~60 × 40 µm), MEMBRANA ÚNICA MUITO FINA, LISA E TRANSPARENTE!",
      "No interior vê-se mórula com 4 a 8 (ou 16) blastômeros separados da casca por um espaço claro transparente."
    ],
    dontConfuse: "Se a amostra fecal demorou > 24h no calor, o ovo embriona e eclode larva — diferenciar de Strongyloides!",
    clinical: "Ancilostomíase ('Amarelão' — importante causa de anemia ferropriva microcítica hipocrômica + eosinofilia na zona rural/periferia!). Liberar como 'Ovos de Ancilostomídeos' (A. duodenale e N. americanus têm ovos idênticos).",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de ovo de ancilostomídeo">
      <rect width="220" height="160" rx="12" fill="#f8fafc"/>
      <ellipse cx="110" cy="72" rx="46" ry="31" fill="#ffffff" stroke="#475569" stroke-width="1.8"/>
      <g fill="#cbd5e1" stroke="#64748b" stroke-width="1.4">
        <circle cx="94" cy="64" r="11"/><circle cx="112" cy="61" r="11"/><circle cx="126" cy="71" r="10"/>
        <circle cx="98" cy="80" r="11"/><circle cx="115" cy="81" r="11"/>
      </g>
      <text x="110" y="132" font-size="10" font-weight="bold" text-anchor="middle" fill="#334155">Casca Finíssima Transparente + Blastômeros</text>
    </svg>`
  },
  {
    id: "par_strongyloides",
    category: "Parasitologia",
    subcategory: "Helmintos (Ovos e Larvas)",
    name: "Larva Rabditoide de Strongyloides stercoralis",
    stain: "Rugai / Baermann-Moraes / HPJ — 10x e 40x",
    urgency: "Crítico / Alerta",
    photo: "assets/atlas/photos/par_strongyloides.jpg",
    features: [
      "Nas fezes frescas saem LARVAS RABDITOIDES móveis (~250 µm, esôfago com bulbo) e NÃO ovos!",
      "Duas marcas diagnósticas em 40x: 1) VESTÍBULO BUCAL CURTO (boca curtinha); 2) PRIMÓRDIO GENITAL GRANDE e nítido na metade do corpo!"
    ],
    dontConfuse: "1) Larva de ancilostomídeo eclodida em fezes velhas (tem vestíbulo bucal LONGO e primórdio genital invisível); 2) PELO VEGETAL / TRICOMA (tem parede vegetal rígida refringente, canal reto vazio e base quebrada!).",
    clinical: "ALERTA CRÍTICO se paciente imunossuprimido ou candidato a corticoide sistêmico (risco de hiperinfecção disseminada fatal!). Exige fezes frescas sem refrigeração no Rugai/Baermann.",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de larva de Strongyloides vs pelo vegetal">
      <rect width="220" height="160" rx="12" fill="#f8faf5"/>
      <path d="M 28 54 C 65 34, 125 84, 188 52 C 194 49, 198 46, 202 43 C 194 55, 188 60, 180 64 C 122 96, 65 48, 28 64 Z" fill="#d9e6c3" stroke="#4a6b22" stroke-width="2"/>
      <line x1="28" y1="59" x2="36" y2="57" stroke="#b32424" stroke-width="2.5"/>
      <ellipse cx="112" cy="67" rx="9" ry="5" fill="#7c2d12"/>
      <text x="48" y="34" font-size="8.5" font-weight="bold" fill="#b32424">Vestíbulo bucal CURTO</text>
      <text x="118" y="96" font-size="8.5" font-weight="bold" text-anchor="middle" fill="#7c2d12">Primórdio genital GRANDE</text>
      <path d="M 35 122 L 175 122 L 195 125 L 175 128 L 35 128 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
      <text x="110" y="146" font-size="8.5" text-anchor="middle" fill="#475569">Artefato: Pelo vegetal é reto, rígido e base quebrada</text>
    </svg>`
  },
  {
    id: "par_schisto",
    category: "Parasitologia",
    subcategory: "Helmintos (Ovos e Larvas)",
    name: "Ovo de Schistosoma mansoni",
    stain: "HPJ (Hoffman) / Kato-Katz — 10x e 40x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/par_schisto.jpg",
    features: [
      "Ovo GRANDE (~140–160 × 60 µm — quase 3 vezes maior que outros ovos!), oval alongado, sem opérculo.",
      "ESPINHO LATERAL proeminente e pontiagudo próximo a uma das extremidades + miracídio ciliado no interior.",
      "Muito pesado: afunda rápido no Hoffman e NÃO aparece no Faust!"
    ],
    dontConfuse: "Espinho quebrado ou virado para baixo sob o ovo (gire o foco ou toque levemente a lamínula para visualizar a espícula lateral!).",
    clinical: "Esquistossomose mansônica ('Barriga d'água') — doença de notificação no SINAN conforme normas da Vigilância Epidemiológica Municipal!",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de ovo de Schistosoma mansoni">
      <rect width="220" height="160" rx="12" fill="#fdf8ec"/>
      <path d="M 42 74 C 42 46, 150 42, 172 68 L 192 88 L 166 84 C 142 104, 42 102, 42 74 Z" fill="#e5c07b" stroke="#7a5311" stroke-width="2.6"/>
      <ellipse cx="106" cy="73" rx="46" ry="17" fill="#d1a04b"/>
      <circle cx="184" cy="83" r="13" fill="none" stroke="#c9184a" stroke-width="1.8" stroke-dasharray="3,2"/>
      <text x="110" y="135" font-size="10" font-weight="bold" text-anchor="middle" fill="#7a5311">Ovo Grande (~150 µm) + Espinho Lateral Típico</text>
    </svg>`
  },
  {
    id: "par_taenia",
    category: "Parasitologia",
    subcategory: "Helmintos (Ovos e Larvas)",
    name: "Ovo de Taenia sp. (T. solium / T. saginata)",
    stain: "HPJ (Hoffman) / Ritchie — 40x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/par_taenia.jpg",
    features: [
      "Esférico (~30–40 µm), parede (embrióforo) MUITO ESPESSA, marrom-escura e ESTRIADA RADIALMENTE ('pneu de trator / roda de carroça').",
      "No interior: oncosfera (embrião hexacanto) com 3 pares de acúleos (6 ganchinhos refringentes)."
    ],
    dontConfuse: "Grãos de pólen redondos (o pólen NÃO possui os 6 acúleos/ganchos do embrião hexacanto no interior!).",
    clinical: "Teníase! Liberar obrigatoriamente como 'Ovos de Taenia sp.' (os ovos de T. solium e T. saginata são idênticos). MÁXIMA BIOSSEGURANÇA na bancada: a ingestão acidental de ovos de T. solium causa Neurocisticercose humana!",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de ovo de Taenia">
      <rect width="220" height="160" rx="12" fill="#fdf8ec"/>
      <circle cx="110" cy="70" r="36" fill="#e8cfa0" stroke="#5c3a08" stroke-width="9" stroke-dasharray="3,2"/>
      <circle cx="110" cy="70" r="28" fill="#f5e3be" stroke="#5c3a08" stroke-width="1.5"/>
      <g stroke="#5c3a08" stroke-width="2" stroke-linecap="round">
        <line x1="98" y1="62" x2="103" y2="56"/><line x1="103" y1="64" x2="107" y2="57"/>
        <line x1="108" y1="80" x2="110" y2="88"/><line x1="113" y1="80" x2="115" y2="88"/>
        <line x1="120" y1="63" x2="116" y2="56"/><line x1="124" y1="66" x2="120" y2="59"/>
      </g>
      <text x="110" y="135" font-size="10" font-weight="bold" text-anchor="middle" fill="#5c3a08">Embrióforo Estriado ("Pneu") + 6 Acúleos</text>
    </svg>`
  },
  {
    id: "par_hnana",
    category: "Parasitologia",
    subcategory: "Helmintos (Ovos e Larvas)",
    name: "Ovo de Hymenolepis nana",
    stain: "Faust / HPJ — 40x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/par_hnana.jpg",
    features: [
      "Quase esférico/oval (~40–45 µm), INCOLOR/TRANSPARENTE ('chapéu mexicano visto de cima').",
      "Duas membranas delicadas; a membrana interna tem dois espessamentos polares de onde saem 4 a 8 FILAMENTOS POLARES finos no espaço entre as membranas!",
      "Embrião hexacanto central com 6 acúleos (3 pares de ganchos)."
    ],
    dontConfuse: "Hymenolepis diminuta (é bem maior ~70 µm, amarelado pelo bile, tem os 6 acúleos, mas NÃO possui filamentos polares!).",
    clinical: "Himenolepíase (a tênia anã — muito frequente em crianças em idade escolar/creches com transmissão direta pessoa a pessoa).",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de ovo de Hymenolepis nana">
      <rect width="220" height="160" rx="12" fill="#f8fafc"/>
      <ellipse cx="110" cy="70" rx="42" ry="36" fill="#ffffff" stroke="#475569" stroke-width="2"/>
      <ellipse cx="110" cy="70" rx="23" ry="20" fill="#f1f5f9" stroke="#334155" stroke-width="1.8"/>
      <path d="M 87 70 C 76 58, 74 50, 82 42 M 87 70 C 75 74, 74 84, 84 92" fill="none" stroke="#64748b" stroke-width="1.3"/>
      <path d="M 133 70 C 144 58, 146 50, 138 42 M 133 70 C 145 74, 146 84, 136 92" fill="none" stroke="#64748b" stroke-width="1.3"/>
      <g stroke="#1e293b" stroke-width="1.8"><line x1="103" y1="66" x2="105" y2="74"/><line x1="110" y1="65" x2="110" y2="75"/><line x1="117" y1="66" x2="115" y2="74"/></g>
      <text x="110" y="135" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#334155">Transparente • Filamentos Polares + 6 Acúleos</text>
    </svg>`
  },
  {
    id: "par_enterobius",
    category: "Parasitologia",
    subcategory: "Helmintos (Ovos e Larvas)",
    name: "Ovo de Enterobius vermicularis (Oxiúrus)",
    stain: "Fita Gomada (Graham) ou HPJ — 10x e 40x",
    urgency: "Patológico",
    photo: "assets/atlas/photos/par_enterobius.jpg",
    features: [
      "Formato clássico da LETRA 'D' (~55 × 25 µm): um lado nitidamente ACHATADO e o outro lado CONVEXO!",
      "Casca dupla lisa, incolor/transparente, contendo larva já formada dobrada no interior."
    ],
    dontConfuse: "Esporos fúngicos assimétricos (são muito menores, ~8–15 µm, e não têm larva dentro).",
    clinical: "Enterobíase / Oxiuríase (prurido anal noturno intenso em crianças; pode aparecer também como achado incidental no sedimento de urina de meninas!). O EPF comum falha em > 85% dos casos — o método ideal é a Fita Gomada matinal (Graham).",
    svg: `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de ovo de Enterobius vermicularis">
      <rect width="220" height="160" rx="12" fill="#f8fafc"/>
      <path d="M 55 88 L 165 88 C 168 42, 52 42, 55 88 Z" fill="#ffffff" stroke="#334155" stroke-width="2.6"/>
      <path d="M 68 81 L 150 81 C 150 54, 72 54, 82 74 C 92 78, 128 76, 136 68" fill="none" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
      <text x="110" y="130" font-size="10" font-weight="bold" text-anchor="middle" fill="#334155">Formato em "D" (1 lado reto + 1 convexo)</text>
      <text x="110" y="146" font-size="9" text-anchor="middle" fill="#555">Transparente com larva no interior</text>
    </svg>`
  }
];
