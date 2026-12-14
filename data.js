/* =========================================================
   Cartas de Kana — dados dos caracteres (hiragana e katakana)
   k: kana · r: romaji · s: som (quando difere do romaji)
   row: família · g: grupo · st: nº de traços · alt: variação
   tip: dica de pronúncia · w: [palavra, romaji, tradução]
   ========================================================= */

const ROWS = [
  { id: 'a', label: 'あ', name: 'Vogais', group: 'basic' },
  { id: 'k', label: 'か', name: 'K', group: 'basic' },
  { id: 's', label: 'さ', name: 'S', group: 'basic' },
  { id: 't', label: 'た', name: 'T', group: 'basic' },
  { id: 'n', label: 'な', name: 'N', group: 'basic' },
  { id: 'h', label: 'は', name: 'H', group: 'basic' },
  { id: 'm', label: 'ま', name: 'M', group: 'basic' },
  { id: 'y', label: 'や', name: 'Y', group: 'basic' },
  { id: 'r', label: 'ら', name: 'R', group: 'basic' },
  { id: 'w', label: 'わ', name: 'W · N', group: 'basic' },
  { id: 'g', label: 'が', name: 'G', group: 'dakuten' },
  { id: 'z', label: 'ざ', name: 'Z', group: 'dakuten' },
  { id: 'd', label: 'だ', name: 'D', group: 'dakuten' },
  { id: 'b', label: 'ば', name: 'B', group: 'dakuten' },
  { id: 'p', label: 'ぱ', name: 'P', group: 'dakuten' },
];

const R_TIP = 'O "r" japonês é um toque leve da língua, como o "r" de "caro" — nunca o "r" forte de "rato".';

const HIRAGANA = [
  // Vogais
  { k: 'あ', r: 'a', row: 'a', st: 3, tip: 'Como o "a" de "casa".', w: ['あめ', 'ame', 'chuva'] },
  { k: 'い', r: 'i', row: 'a', st: 2, tip: 'Como o "i" de "vida".', w: ['いぬ', 'inu', 'cachorro'] },
  { k: 'う', r: 'u', row: 'a', st: 2, tip: '"u" curto, com os lábios quase sem arredondar.', w: ['うみ', 'umi', 'mar'] },
  { k: 'え', r: 'e', row: 'a', st: 2, tip: 'Entre o "é" e o "ê", como em "ela".', w: ['えき', 'eki', 'estação'] },
  { k: 'お', r: 'o', row: 'a', st: 3, tip: 'Como o "ô" de "ovo".', w: ['おちゃ', 'ocha', 'chá'] },
  // K
  { k: 'か', r: 'ka', row: 'k', st: 3, tip: 'Como "ca" de "casa".', w: ['かさ', 'kasa', 'guarda-chuva'] },
  { k: 'き', r: 'ki', row: 'k', st: 4, alt: 3, tip: 'Como "qui" de "quilo".', w: ['き', 'ki', 'árvore'] },
  { k: 'く', r: 'ku', row: 'k', st: 1, tip: 'Como "cu" de "cuidado", com o "u" bem leve.', w: ['くつ', 'kutsu', 'sapato'] },
  { k: 'け', r: 'ke', row: 'k', st: 3, tip: 'Como "quê".', w: ['けむり', 'kemuri', 'fumaça'] },
  { k: 'こ', r: 'ko', row: 'k', st: 2, tip: 'Como "cô" de "coco".', w: ['こども', 'kodomo', 'criança'] },
  // S
  { k: 'さ', r: 'sa', row: 's', st: 3, alt: 2, tip: 'Como "sa" de "sapo".', w: ['さかな', 'sakana', 'peixe'] },
  { k: 'し', r: 'shi', row: 's', st: 1, tip: 'Soa como "xi" (de "xícara") — não "si"!', w: ['しろ', 'shiro', 'branco'] },
  { k: 'す', r: 'su', row: 's', st: 2, tip: 'Como "su" de "suco", com o "u" quase mudo.', w: ['すし', 'sushi', 'sushi'] },
  { k: 'せ', r: 'se', row: 's', st: 3, tip: 'Como "sê".', w: ['せかい', 'sekai', 'mundo'] },
  { k: 'そ', r: 'so', row: 's', st: 1, alt: 2, tip: 'Como "sô".', w: ['そら', 'sora', 'céu'] },
  // T
  { k: 'た', r: 'ta', row: 't', st: 4, tip: 'Como "tá".', w: ['たまご', 'tamago', 'ovo'] },
  { k: 'ち', r: 'chi', row: 't', st: 2, tip: 'Soa como "tchi" (de "tchau").', w: ['ちず', 'chizu', 'mapa'] },
  { k: 'つ', r: 'tsu', row: 't', st: 1, tip: 'Som "ts" + u, como em "tsunami".', w: ['つき', 'tsuki', 'lua'] },
  { k: 'て', r: 'te', row: 't', st: 1, tip: 'Como "tê" — nunca "tchê".', w: ['て', 'te', 'mão'] },
  { k: 'と', r: 'to', row: 't', st: 2, tip: 'Como "tô".', w: ['とり', 'tori', 'pássaro'] },
  // N
  { k: 'な', r: 'na', row: 'n', st: 4, tip: 'Como "ná".', w: ['なつ', 'natsu', 'verão'] },
  { k: 'に', r: 'ni', row: 'n', st: 3, tip: 'Como "ni" de "ninho".', w: ['にく', 'niku', 'carne'] },
  { k: 'ぬ', r: 'nu', row: 'n', st: 2, tip: 'Como "nu".', w: ['ぬの', 'nuno', 'tecido'] },
  { k: 'ね', r: 'ne', row: 'n', st: 2, tip: 'Como "nê".', w: ['ねこ', 'neko', 'gato'] },
  { k: 'の', r: 'no', row: 'n', st: 1, tip: 'Como "nô". Também é a partícula de posse.', w: ['のり', 'nori', 'alga'] },
  // H
  { k: 'は', r: 'ha', row: 'h', st: 3, tip: 'O "h" é aspirado, como no inglês "house". Como partícula, lê-se "wa".', w: ['はな', 'hana', 'flor'] },
  { k: 'ひ', r: 'hi', row: 'h', st: 1, tip: '"h" aspirado, quase um "x" bem suave: "hi".', w: ['ひ', 'hi', 'fogo'] },
  { k: 'ふ', r: 'fu', row: 'h', st: 4, tip: 'Entre "fu" e "hu": sopre de leve sem encostar os dentes no lábio.', w: ['ふね', 'fune', 'barco'] },
  { k: 'へ', r: 'he', row: 'h', st: 1, tip: '"h" aspirado: "he". Como partícula de direção, lê-se "e".', w: ['へや', 'heya', 'quarto'] },
  { k: 'ほ', r: 'ho', row: 'h', st: 4, tip: '"h" aspirado: "ho".', w: ['ほし', 'hoshi', 'estrela'] },
  // M
  { k: 'ま', r: 'ma', row: 'm', st: 3, tip: 'Como "má".', w: ['まど', 'mado', 'janela'] },
  { k: 'み', r: 'mi', row: 'm', st: 2, tip: 'Como "mi".', w: ['みず', 'mizu', 'água'] },
  { k: 'む', r: 'mu', row: 'm', st: 3, tip: 'Como "mu", com o "u" leve.', w: ['むし', 'mushi', 'inseto'] },
  { k: 'め', r: 'me', row: 'm', st: 2, tip: 'Como "mê".', w: ['め', 'me', 'olho'] },
  { k: 'も', r: 'mo', row: 'm', st: 3, tip: 'Como "mô".', w: ['もり', 'mori', 'floresta'] },
  // Y
  { k: 'や', r: 'ya', row: 'y', st: 3, tip: 'Como "iá".', w: ['やま', 'yama', 'montanha'] },
  { k: 'ゆ', r: 'yu', row: 'y', st: 2, tip: 'Como "iú".', w: ['ゆき', 'yuki', 'neve'] },
  { k: 'よ', r: 'yo', row: 'y', st: 2, tip: 'Como "iô".', w: ['よる', 'yoru', 'noite'] },
  // R
  { k: 'ら', r: 'ra', row: 'r', st: 2, tip: R_TIP, w: ['らいおん', 'raion', 'leão'] },
  { k: 'り', r: 'ri', row: 'r', st: 2, alt: 1, tip: R_TIP, w: ['りんご', 'ringo', 'maçã'] },
  { k: 'る', r: 'ru', row: 'r', st: 1, tip: R_TIP, w: ['くるま', 'kuruma', 'carro'] },
  { k: 'れ', r: 're', row: 'r', st: 2, tip: R_TIP, w: ['れきし', 'rekishi', 'história'] },
  { k: 'ろ', r: 'ro', row: 'r', st: 1, tip: R_TIP, w: ['ろうそく', 'rousoku', 'vela'] },
  // W · N
  { k: 'わ', r: 'wa', row: 'w', st: 2, tip: 'Como "uá".', w: ['わたし', 'watashi', 'eu'] },
  { k: 'を', r: 'wo', s: 'o', row: 'w', st: 3, tip: 'Lido como "o". Usado quase só como partícula de objeto.', w: ['ほんをよむ', 'hon o yomu', 'ler um livro'] },
  { k: 'ん', r: 'n', row: 'w', st: 1, tip: 'Som nasal, como o final de "bem". É o único que soa sozinho, sem vogal.', w: ['ほん', 'hon', 'livro'] },
  // G
  { k: 'が', r: 'ga', row: 'g', st: 5, tip: 'Como "gá" — o "g" é sempre duro.', w: ['がっこう', 'gakkou', 'escola'] },
  { k: 'ぎ', r: 'gi', row: 'g', st: 6, tip: 'Como "gui" de "guitarra" — nunca "ji".', w: ['ぎんこう', 'ginkou', 'banco'] },
  { k: 'ぐ', r: 'gu', row: 'g', st: 3, tip: 'Como "gu".', w: ['かぐ', 'kagu', 'móveis'] },
  { k: 'げ', r: 'ge', row: 'g', st: 5, tip: 'Como "guê" — nunca "jê".', w: ['げんき', 'genki', 'saudável, animado'] },
  { k: 'ご', r: 'go', row: 'g', st: 4, tip: 'Como "gô".', w: ['ごはん', 'gohan', 'arroz, refeição'] },
  // Z
  { k: 'ざ', r: 'za', row: 'z', st: 5, tip: 'Como "zá".', w: ['ざっし', 'zasshi', 'revista'] },
  { k: 'じ', r: 'ji', row: 'z', st: 3, tip: 'Como "dji" ou "ji" (de "jipe").', w: ['じかん', 'jikan', 'tempo, hora'] },
  { k: 'ず', r: 'zu', row: 'z', st: 4, tip: 'Como "dzu" ou "zu".', w: ['すずめ', 'suzume', 'pardal'] },
  { k: 'ぜ', r: 'ze', row: 'z', st: 5, tip: 'Como "zê".', w: ['かぜ', 'kaze', 'vento'] },
  { k: 'ぞ', r: 'zo', row: 'z', st: 3, tip: 'Como "zô".', w: ['ぞう', 'zou', 'elefante'] },
  // D
  { k: 'だ', r: 'da', row: 'd', st: 6, tip: 'Como "dá".', w: ['だいがく', 'daigaku', 'universidade'] },
  { k: 'ぢ', r: 'ji', row: 'd', st: 4, tip: 'Mesmo som de じ (ji). É raro.', w: ['はなぢ', 'hanaji', 'sangramento nasal'] },
  { k: 'づ', r: 'zu', row: 'd', st: 3, tip: 'Mesmo som de ず (zu). É raro.', w: ['つづく', 'tsuzuku', 'continuar'] },
  { k: 'で', r: 'de', row: 'd', st: 3, tip: 'Como "dê" — nunca "djê".', w: ['でんわ', 'denwa', 'telefone'] },
  { k: 'ど', r: 'do', row: 'd', st: 4, tip: 'Como "dô".', w: ['どこ', 'doko', 'onde'] },
  // B
  { k: 'ば', r: 'ba', row: 'b', st: 5, tip: 'Como "bá".', w: ['ばら', 'bara', 'rosa'] },
  { k: 'び', r: 'bi', row: 'b', st: 3, tip: 'Como "bi".', w: ['えび', 'ebi', 'camarão'] },
  { k: 'ぶ', r: 'bu', row: 'b', st: 6, tip: 'Como "bu".', w: ['ぶた', 'buta', 'porco'] },
  { k: 'べ', r: 'be', row: 'b', st: 3, tip: 'Como "bê".', w: ['べんとう', 'bentou', 'marmita'] },
  { k: 'ぼ', r: 'bo', row: 'b', st: 6, tip: 'Como "bô".', w: ['ぼうし', 'boushi', 'chapéu'] },
  // P
  { k: 'ぱ', r: 'pa', row: 'p', st: 4, tip: 'Como "pá".', w: ['ぱん', 'pan', 'pão'] },
  { k: 'ぴ', r: 'pi', row: 'p', st: 2, tip: 'Como "pi".', w: ['ぴかぴか', 'pikapika', 'brilhante'] },
  { k: 'ぷ', r: 'pu', row: 'p', st: 5, tip: 'Como "pu".', w: ['てんぷら', 'tenpura', 'tempurá'] },
  { k: 'ぺ', r: 'pe', row: 'p', st: 2, tip: 'Como "pê".', w: ['ぺらぺら', 'perapera', 'fluente'] },
  { k: 'ぽ', r: 'po', row: 'p', st: 5, tip: 'Como "pô".', w: ['たんぽぽ', 'tanpopo', 'dente-de-leão'] },
];

// grupo de cada caractere
HIRAGANA.forEach(h => { h.g = ROWS.find(r => r.id === h.row).group; });

// Caracteres que costumam ser confundidos (usados como alternativas "difíceis" no quiz)
const CONFUSABLES = {
  'あ': ['お', 'め', 'ぬ'], 'お': ['あ', 'む', 'す'], 'い': ['り', 'こ', 'け'], 'り': ['い', 'け', 'わ'],
  'う': ['つ', 'ら', 'ろ'], 'つ': ['う', 'し', 'へ'], 'さ': ['ち', 'き', 'せ'], 'ち': ['さ', 'ら', 'る'],
  'き': ['さ', 'ま', 'も'], 'ぬ': ['め', 'ね', 'の'], 'め': ['ぬ', 'あ', 'の'], 'ね': ['れ', 'わ', 'ぬ'],
  'れ': ['ね', 'わ', 'る'], 'わ': ['れ', 'ね', 'ゆ'], 'は': ['ほ', 'け', 'よ'], 'ほ': ['は', 'ま', 'け'],
  'ま': ['ほ', 'も', 'よ'], 'る': ['ろ', 'ら', 'ち'], 'ろ': ['る', 'ら', 'う'], 'こ': ['に', 'い', 'て'],
  'に': ['こ', 'た', 'け'], 'た': ['な', 'に', 'は'], 'な': ['た', 'は', 'ふ'], 'け': ['は', 'い', 'に'],
  'し': ['つ', 'も', 'ん'], 'も': ['し', 'ま', 'き'], 'ん': ['そ', 'し', 'え'], 'そ': ['ん', 'て', 'ろ'],
  'て': ['そ', 'こ', 'と'], 'く': ['へ', 'し', 'て'], 'へ': ['く', 'つ', 'し'], 'ゆ': ['わ', 'る', 'ね'],
  'よ': ['ま', 'は', 'ほ'], 'え': ['ん', 'そ', 'る'], 'ら': ['う', 'ち', 'ろ'], 'を': ['と', 'も', 'お'],
  'と': ['を', 'こ', 'て'], 'す': ['む', 'お', 'あ'], 'む': ['す', 'お', 'め'], 'み': ['め', 'ゆ', 'の'],
  'ふ': ['な', 'か', 'む'], 'ひ': ['い', 'へ', 'く'], 'の': ['め', 'ぬ', 'あ'], 'せ': ['さ', 'や', 'ち'],
  'や': ['か', 'せ', 'わ'], 'か': ['や', 'た', 'き'],
};

const TABLE_BASIC = [
  ['あ', 'い', 'う', 'え', 'お'],
  ['か', 'き', 'く', 'け', 'こ'],
  ['さ', 'し', 'す', 'せ', 'そ'],
  ['た', 'ち', 'つ', 'て', 'と'],
  ['な', 'に', 'ぬ', 'ね', 'の'],
  ['は', 'ひ', 'ふ', 'へ', 'ほ'],
  ['ま', 'み', 'む', 'め', 'も'],
  ['や', '', 'ゆ', '', 'よ'],
  ['ら', 'り', 'る', 'れ', 'ろ'],
  ['わ', '', '', '', 'を'],
  ['ん', '', '', '', ''],
];

const TABLE_DAKU = [
  ['が', 'ぎ', 'ぐ', 'げ', 'ご'],
  ['ざ', 'じ', 'ず', 'ぜ', 'ぞ'],
  ['だ', 'ぢ', 'づ', 'で', 'ど'],
  ['ば', 'び', 'ぶ', 'べ', 'ぼ'],
  ['ぱ', 'ぴ', 'ぷ', 'ぺ', 'ぽ'],
];

/* =========================================================
   Vocabulário — Fase 2 (montar palavras) e Fase 3 (significados)
   k: palavra · r: romaji · pt: significado · e: emoji · cat: categoria
   Só usa caracteres da tabela acima (sem ゃ/っ pequenos nem vogais longas),
   para que toda palavra possa ser montada com as cartas.
   ========================================================= */
const WORD_CATS = {
  animais: '🐾 Animais',
  natureza: '🌿 Natureza',
  comida: '🍙 Comida',
  corpo: '🧍 Corpo',
  coisas: '🎒 Objetos',
  cores: '🎨 Cores',
  lugares: '🏠 Pessoas e lugares',
};

const WORDS = [
  // Animais
  { k: 'ねこ', r: 'neko', pt: 'gato', e: '🐱', cat: 'animais' },
  { k: 'いぬ', r: 'inu', pt: 'cachorro', e: '🐶', cat: 'animais' },
  { k: 'さかな', r: 'sakana', pt: 'peixe', e: '🐟', cat: 'animais' },
  { k: 'とり', r: 'tori', pt: 'pássaro', e: '🐦', cat: 'animais' },
  { k: 'うま', r: 'uma', pt: 'cavalo', e: '🐴', cat: 'animais' },
  { k: 'くま', r: 'kuma', pt: 'urso', e: '🐻', cat: 'animais' },
  { k: 'うし', r: 'ushi', pt: 'vaca', e: '🐮', cat: 'animais' },
  { k: 'ぶた', r: 'buta', pt: 'porco', e: '🐷', cat: 'animais' },
  { k: 'むし', r: 'mushi', pt: 'inseto', e: '🐛', cat: 'animais' },
  // Natureza
  { k: 'みず', r: 'mizu', pt: 'água', e: '💧', cat: 'natureza' },
  { k: 'やま', r: 'yama', pt: 'montanha', e: '⛰️', cat: 'natureza' },
  { k: 'かわ', r: 'kawa', pt: 'rio', e: '🏞️', cat: 'natureza' },
  { k: 'うみ', r: 'umi', pt: 'mar', e: '🌊', cat: 'natureza' },
  { k: 'そら', r: 'sora', pt: 'céu', e: '☁️', cat: 'natureza' },
  { k: 'あめ', r: 'ame', pt: 'chuva', e: '🌧️', cat: 'natureza' },
  { k: 'ゆき', r: 'yuki', pt: 'neve', e: '❄️', cat: 'natureza' },
  { k: 'はな', r: 'hana', pt: 'flor', e: '🌺', cat: 'natureza' },
  { k: 'さくら', r: 'sakura', pt: 'cerejeira', e: '🌸', cat: 'natureza' },
  { k: 'ほし', r: 'hoshi', pt: 'estrela', e: '⭐', cat: 'natureza' },
  { k: 'つき', r: 'tsuki', pt: 'lua', e: '🌙', cat: 'natureza' },
  { k: 'もり', r: 'mori', pt: 'floresta', e: '🌲', cat: 'natureza' },
  { k: 'かぜ', r: 'kaze', pt: 'vento', e: '🍃', cat: 'natureza' },
  // Comida
  { k: 'すし', r: 'sushi', pt: 'sushi', e: '🍣', cat: 'comida' },
  { k: 'たまご', r: 'tamago', pt: 'ovo', e: '🥚', cat: 'comida' },
  { k: 'ごはん', r: 'gohan', pt: 'arroz, refeição', e: '🍚', cat: 'comida' },
  { k: 'にく', r: 'niku', pt: 'carne', e: '🍖', cat: 'comida' },
  { k: 'りんご', r: 'ringo', pt: 'maçã', e: '🍎', cat: 'comida' },
  { k: 'みかん', r: 'mikan', pt: 'tangerina', e: '🍊', cat: 'comida' },
  { k: 'いちご', r: 'ichigo', pt: 'morango', e: '🍓', cat: 'comida' },
  { k: 'ぱん', r: 'pan', pt: 'pão', e: '🍞', cat: 'comida' },
  { k: 'のり', r: 'nori', pt: 'alga', e: '🍙', cat: 'comida' },
  // Corpo
  { k: 'みみ', r: 'mimi', pt: 'orelha', e: '👂', cat: 'corpo' },
  { k: 'くち', r: 'kuchi', pt: 'boca', e: '👄', cat: 'corpo' },
  { k: 'かお', r: 'kao', pt: 'rosto', e: '🙂', cat: 'corpo' },
  { k: 'あし', r: 'ashi', pt: 'pé, perna', e: '🦶', cat: 'corpo' },
  // Objetos
  { k: 'くるま', r: 'kuruma', pt: 'carro', e: '🚗', cat: 'coisas' },
  { k: 'でんわ', r: 'denwa', pt: 'telefone', e: '☎️', cat: 'coisas' },
  { k: 'ほん', r: 'hon', pt: 'livro', e: '📖', cat: 'coisas' },
  { k: 'かさ', r: 'kasa', pt: 'guarda-chuva', e: '☂️', cat: 'coisas' },
  { k: 'かばん', r: 'kaban', pt: 'bolsa, mochila', e: '🎒', cat: 'coisas' },
  { k: 'くつ', r: 'kutsu', pt: 'sapato', e: '👟', cat: 'coisas' },
  { k: 'てがみ', r: 'tegami', pt: 'carta', e: '✉️', cat: 'coisas' },
  { k: 'ふね', r: 'fune', pt: 'barco', e: '⛵', cat: 'coisas' },
  { k: 'おかね', r: 'okane', pt: 'dinheiro', e: '💰', cat: 'coisas' },
  // Cores
  { k: 'あか', r: 'aka', pt: 'vermelho', e: '🔴', cat: 'cores' },
  { k: 'あお', r: 'ao', pt: 'azul', e: '🔵', cat: 'cores' },
  { k: 'しろ', r: 'shiro', pt: 'branco', e: '⚪', cat: 'cores' },
  { k: 'くろ', r: 'kuro', pt: 'preto', e: '⚫', cat: 'cores' },
  { k: 'みどり', r: 'midori', pt: 'verde', e: '🟢', cat: 'cores' },
  // Pessoas e lugares
  { k: 'ひと', r: 'hito', pt: 'pessoa', e: '🧑', cat: 'lugares' },
  { k: 'ともだち', r: 'tomodachi', pt: 'amigo', e: '🤝', cat: 'lugares' },
  { k: 'こども', r: 'kodomo', pt: 'criança', e: '🧒', cat: 'lugares' },
  { k: 'いえ', r: 'ie', pt: 'casa', e: '🏠', cat: 'lugares' },
  { k: 'えき', r: 'eki', pt: 'estação', e: '🚉', cat: 'lugares' },
  { k: 'みせ', r: 'mise', pt: 'loja', e: '🏪', cat: 'lugares' },
  { k: 'へや', r: 'heya', pt: 'quarto', e: '🛏️', cat: 'lugares' },
];

/* =========================================================
   カタカナ — mesmos sons e famílias do hiragana, outra escrita.
   Usado para palavras estrangeiras, nomes e ênfase.
   ========================================================= */

const ROWS_KATAKANA = [
  { id: 'a', label: 'ア', name: 'Vogais', group: 'basic' },
  { id: 'k', label: 'カ', name: 'K', group: 'basic' },
  { id: 's', label: 'サ', name: 'S', group: 'basic' },
  { id: 't', label: 'タ', name: 'T', group: 'basic' },
  { id: 'n', label: 'ナ', name: 'N', group: 'basic' },
  { id: 'h', label: 'ハ', name: 'H', group: 'basic' },
  { id: 'm', label: 'マ', name: 'M', group: 'basic' },
  { id: 'y', label: 'ヤ', name: 'Y', group: 'basic' },
  { id: 'r', label: 'ラ', name: 'R', group: 'basic' },
  { id: 'w', label: 'ワ', name: 'W · N', group: 'basic' },
  { id: 'g', label: 'ガ', name: 'G', group: 'dakuten' },
  { id: 'z', label: 'ザ', name: 'Z', group: 'dakuten' },
  { id: 'd', label: 'ダ', name: 'D', group: 'dakuten' },
  { id: 'b', label: 'バ', name: 'B', group: 'dakuten' },
  { id: 'p', label: 'パ', name: 'P', group: 'dakuten' },
];

const KATAKANA = [
  // Vogais
  { k: 'ア', r: 'a', row: 'a', st: 2, tip: 'Como o "a" de "casa". O katakana aparece em palavras estrangeiras, como アニメ (anime).', w: ['アニメ', 'anime', 'anime, desenho animado'] },
  { k: 'イ', r: 'i', row: 'a', st: 2, tip: 'Como o "i" de "vida".', w: ['イス', 'isu', 'cadeira'] },
  { k: 'ウ', r: 'u', row: 'a', st: 3, tip: '"u" curto, com os lábios quase sem arredondar. Cuidado para não confundir com ワ (wa).', w: ['ウサギ', 'usagi', 'coelho'] },
  { k: 'エ', r: 'e', row: 'a', st: 3, tip: 'Entre o "é" e o "ê", como em "ela".', w: ['エビ', 'ebi', 'camarão'] },
  { k: 'オ', r: 'o', row: 'a', st: 3, tip: 'Como o "ô" de "ovo".', w: ['オレンジ', 'orenji', 'laranja'] },
  // K
  { k: 'カ', r: 'ka', row: 'k', st: 2, tip: 'Como "ca" de "casa".', w: ['カメラ', 'kamera', 'câmera'] },
  { k: 'キ', r: 'ki', row: 'k', st: 3, tip: 'Como "qui" de "quilo".', w: ['キロ', 'kiro', 'quilo, quilômetro'] },
  { k: 'ク', r: 'ku', row: 'k', st: 1, tip: 'Como "cu" de "cuidado", com o "u" bem leve. Parecido com タ (ta) — repare no traço de baixo.', w: ['クラス', 'kurasu', 'turma, classe'] },
  { k: 'ケ', r: 'ke', row: 'k', st: 3, tip: 'Como "quê".', w: ['ケシゴム', 'keshigomu', 'borracha'] },
  { k: 'コ', r: 'ko', row: 'k', st: 2, tip: 'Como "cô" de "coco".', w: ['コイン', 'koin', 'moeda'] },
  // S
  { k: 'サ', r: 'sa', row: 's', st: 3, tip: 'Como "sa" de "sapo".', w: ['サラダ', 'sarada', 'salada'] },
  { k: 'シ', r: 'shi', row: 's', st: 3, tip: 'Soa como "xi" (de "xícara") — não "si"! Os traços são mais deitados que os do ツ (tsu).', w: ['シカ', 'shika', 'veado, cervo'] },
  { k: 'ス', r: 'su', row: 's', st: 2, tip: 'Como "su" de "suco", com o "u" quase mudo. Parecido com ヌ (nu).', w: ['スマホ', 'sumaho', 'celular'] },
  { k: 'セ', r: 'se', row: 's', st: 2, tip: 'Como "sê".', w: ['セミ', 'semi', 'cigarra'] },
  { k: 'ソ', r: 'so', row: 's', st: 2, tip: 'Como "sô". Parecido com ン (n): no ソ, o traço longo desce mais inclinado.', w: ['ソバ', 'soba', 'macarrão de trigo sarraceno'] },
  // T
  { k: 'タ', r: 'ta', row: 't', st: 3, tip: 'Como "tá". Parecido com ク (ku) — no タ, o traço de baixo é mais longo.', w: ['タコ', 'tako', 'polvo'] },
  { k: 'チ', r: 'chi', row: 't', st: 3, tip: 'Soa como "tchi" (de "tchau").', w: ['チリ', 'Chiri', 'Chile'] },
  { k: 'ツ', r: 'tsu', row: 't', st: 3, tip: 'Som "ts" + u, como em "tsunami". Os traços são mais em pé que os do シ (shi).', w: ['ツナ', 'tsuna', 'atum'] },
  { k: 'テ', r: 'te', row: 't', st: 3, tip: 'Como "tê" — nunca "tchê".', w: ['テレビ', 'terebi', 'televisão'] },
  { k: 'ト', r: 'to', row: 't', st: 2, tip: 'Como "tô".', w: ['トマト', 'tomato', 'tomate'] },
  // N
  { k: 'ナ', r: 'na', row: 'n', st: 2, tip: 'Como "ná". Parecido com メ (me).', w: ['ナイフ', 'naifu', 'faca'] },
  { k: 'ニ', r: 'ni', row: 'n', st: 2, tip: 'Como "ni" de "ninho".', w: ['ニンジン', 'ninjin', 'cenoura'] },
  { k: 'ヌ', r: 'nu', row: 'n', st: 2, tip: 'Como "nu". Parecido com ス (su) — o ヌ tem um cruzamento a mais.', w: ['ヌノ', 'nuno', 'tecido'] },
  { k: 'ネ', r: 'ne', row: 'n', st: 4, tip: 'Como "nê".', w: ['ネコ', 'neko', 'gato'] },
  { k: 'ノ', r: 'no', row: 'n', st: 1, tip: 'Como "nô". Um traço só, descendo da direita para a esquerda.', w: ['ノリ', 'nori', 'alga'] },
  // H
  { k: 'ハ', r: 'ha', row: 'h', st: 2, tip: 'O "h" é aspirado, como no inglês "house".', w: ['ハム', 'hamu', 'presunto'] },
  { k: 'ヒ', r: 'hi', row: 'h', st: 2, tip: '"h" aspirado, quase um "x" bem suave: "hi".', w: ['ヒント', 'hinto', 'dica'] },
  { k: 'フ', r: 'fu', row: 'h', st: 1, tip: 'Entre "fu" e "hu": sopre de leve sem encostar os dentes no lábio. Com vogal pequena vira fa, fi, fe, fo.', w: ['フランス', 'Furansu', 'França'] },
  { k: 'ヘ', r: 'he', row: 'h', st: 1, tip: '"h" aspirado: "he". Igualzinho ao へ do hiragana.', w: ['ヘビ', 'hebi', 'cobra'] },
  { k: 'ホ', r: 'ho', row: 'h', st: 4, tip: '"h" aspirado: "ho".', w: ['ホテル', 'hoteru', 'hotel'] },
  // M
  { k: 'マ', r: 'ma', row: 'm', st: 2, tip: 'Como "má".', w: ['マンガ', 'manga', 'mangá, quadrinhos'] },
  { k: 'ミ', r: 'mi', row: 'm', st: 3, tip: 'Como "mi". Três traços deitados.', w: ['ミルク', 'miruku', 'leite'] },
  { k: 'ム', r: 'mu', row: 'm', st: 2, tip: 'Como "mu", com o "u" leve.', w: ['ムシ', 'mushi', 'inseto'] },
  { k: 'メ', r: 'me', row: 'm', st: 2, tip: 'Como "mê". Parecido com ナ (na).', w: ['メロン', 'meron', 'melão'] },
  { k: 'モ', r: 'mo', row: 'm', st: 3, tip: 'Como "mô".', w: ['モモ', 'momo', 'pêssego'] },
  // Y
  { k: 'ヤ', r: 'ya', row: 'y', st: 2, tip: 'Como "iá".', w: ['ヤギ', 'yagi', 'cabra'] },
  { k: 'ユ', r: 'yu', row: 'y', st: 2, tip: 'Como "iú".', w: ['ユズ', 'yuzu', 'yuzu (fruta cítrica)'] },
  { k: 'ヨ', r: 'yo', row: 'y', st: 3, tip: 'Como "iô".', w: ['ヨガ', 'yoga', 'ioga'] },
  // R
  { k: 'ラ', r: 'ra', row: 'r', st: 2, tip: R_TIP, w: ['ラジオ', 'rajio', 'rádio'] },
  { k: 'リ', r: 'ri', row: 'r', st: 2, tip: R_TIP, w: ['リンゴ', 'ringo', 'maçã'] },
  { k: 'ル', r: 'ru', row: 'r', st: 2, tip: R_TIP, w: ['ルス', 'rusu', 'ausência, não estar em casa'] },
  { k: 'レ', r: 're', row: 'r', st: 1, tip: R_TIP, w: ['レストラン', 'resutoran', 'restaurante'] },
  { k: 'ロ', r: 'ro', row: 'r', st: 3, tip: R_TIP, w: ['ロシア', 'Roshia', 'Rússia'] },
  // W · N
  { k: 'ワ', r: 'wa', row: 'w', st: 2, tip: 'Como "uá". Parecido com ウ (u) — o ワ tem um traço vertical a mais.', w: ['ワイン', 'wain', 'vinho'] },
  { k: 'ヲ', r: 'wo', s: 'o', row: 'w', st: 3, tip: 'Lido como "o". Em katakana é raro: a partícula normalmente se escreve を, em hiragana.', w: ['ホンヲヨム', 'hon o yomu', 'ler um livro'] },
  { k: 'ン', r: 'n', row: 'w', st: 2, tip: 'Som nasal, como o final de "bem". Parecido com ソ (so): no ン, o traço longo é mais deitado.', w: ['パン', 'pan', 'pão'] },
  // G
  { k: 'ガ', r: 'ga', row: 'g', st: 4, tip: 'Como "gá" — o "g" é sempre duro.', w: ['ガラス', 'garasu', 'vidro'] },
  { k: 'ギ', r: 'gi', row: 'g', st: 5, tip: 'Como "gui" de "guitarra" — nunca "ji".', w: ['ギフト', 'gifuto', 'presente'] },
  { k: 'グ', r: 'gu', row: 'g', st: 3, tip: 'Como "gu".', w: ['グミ', 'gumi', 'bala de goma'] },
  { k: 'ゲ', r: 'ge', row: 'g', st: 5, tip: 'Como "guê" — nunca "jê".', w: ['ゲタ', 'geta', 'sandália de madeira'] },
  { k: 'ゴ', r: 'go', row: 'g', st: 4, tip: 'Como "gô".', w: ['ゴリラ', 'gorira', 'gorila'] },
  // Z
  { k: 'ザ', r: 'za', row: 'z', st: 5, tip: 'Como "zá".', w: ['ザル', 'zaru', 'peneira, escorredor'] },
  { k: 'ジ', r: 'ji', row: 'z', st: 5, tip: 'Como "dji" ou "ji" (de "jipe").', w: ['ジム', 'jimu', 'academia'] },
  { k: 'ズ', r: 'zu', row: 'z', st: 4, tip: 'Como "dzu" ou "zu".', w: ['ズボン', 'zubon', 'calça'] },
  { k: 'ゼ', r: 'ze', row: 'z', st: 4, tip: 'Como "zê".', w: ['ゼロ', 'zero', 'zero'] },
  { k: 'ゾ', r: 'zo', row: 'z', st: 4, tip: 'Como "zô".', w: ['ゾウ', 'zou', 'elefante'] },
  // D
  { k: 'ダ', r: 'da', row: 'd', st: 5, tip: 'Como "dá".', w: ['ダンス', 'dansu', 'dança'] },
  { k: 'ヂ', r: 'ji', row: 'd', st: 5, tip: 'Mesmo som de ジ (ji). É raro.', w: ['ハナヂ', 'hanaji', 'sangramento nasal'] },
  { k: 'ヅ', r: 'zu', row: 'd', st: 5, tip: 'Mesmo som de ズ (zu). É raro.', w: ['ツヅク', 'tsuzuku', 'continuar'] },
  { k: 'デ', r: 'de', row: 'd', st: 5, tip: 'Como "dê" — nunca "djê".', w: ['デザイン', 'dezain', 'design'] },
  { k: 'ド', r: 'do', row: 'd', st: 4, tip: 'Como "dô".', w: ['ドア', 'doa', 'porta'] },
  // B
  { k: 'バ', r: 'ba', row: 'b', st: 4, tip: 'Como "bá".', w: ['バス', 'basu', 'ônibus'] },
  { k: 'ビ', r: 'bi', row: 'b', st: 4, tip: 'Como "bi".', w: ['ビル', 'biru', 'prédio'] },
  { k: 'ブ', r: 'bu', row: 'b', st: 3, tip: 'Como "bu".', w: ['ブタ', 'buta', 'porco'] },
  { k: 'ベ', r: 'be', row: 'b', st: 3, tip: 'Como "bê".', w: ['ベル', 'beru', 'sino, campainha'] },
  { k: 'ボ', r: 'bo', row: 'b', st: 6, tip: 'Como "bô".', w: ['ボタン', 'botan', 'botão'] },
  // P
  { k: 'パ', r: 'pa', row: 'p', st: 3, tip: 'Como "pá".', w: ['パンダ', 'panda', 'panda'] },
  { k: 'ピ', r: 'pi', row: 'p', st: 3, tip: 'Como "pi".', w: ['ピアノ', 'piano', 'piano'] },
  { k: 'プ', r: 'pu', row: 'p', st: 2, tip: 'Como "pu".', w: ['プリン', 'purin', 'pudim'] },
  { k: 'ペ', r: 'pe', row: 'p', st: 2, tip: 'Como "pê".', w: ['ペン', 'pen', 'caneta'] },
  { k: 'ポ', r: 'po', row: 'p', st: 5, tip: 'Como "pô".', w: ['ポテト', 'poteto', 'batata'] },
];

// grupo de cada caractere
KATAKANA.forEach(h => { h.g = ROWS_KATAKANA.find(r => r.id === h.row).group; });

// Caracteres que costumam ser confundidos (usados como alternativas "difíceis" no quiz)
const CONFUSABLES_KATAKANA = {
  'シ': ['ツ', 'ソ', 'ン'], 'ツ': ['シ', 'ソ', 'ン'], 'ソ': ['ン', 'シ', 'リ'], 'ン': ['ソ', 'シ', 'ツ'],
  'ク': ['タ', 'ケ', 'ワ'], 'タ': ['ク', 'ケ', 'ヌ'], 'ケ': ['ク', 'タ', 'チ'],
  'ワ': ['ウ', 'フ', 'ラ'], 'ウ': ['ワ', 'フ', 'ラ'], 'フ': ['ワ', 'ラ', 'レ'], 'ラ': ['フ', 'ウ', 'ワ'],
  'ヌ': ['ス', 'メ', 'タ'], 'ス': ['ヌ', 'フ', 'マ'], 'メ': ['ナ', 'ヌ', 'ス'], 'ナ': ['メ', 'テ', 'オ'],
  'ア': ['マ', 'ヤ', 'フ'], 'マ': ['ア', 'ム', 'ス'], 'ム': ['マ', 'ヨ', 'ア'], 'ヤ': ['ア', 'セ', 'マ'],
  'セ': ['サ', 'ヤ', 'ヒ'], 'サ': ['キ', 'セ', 'ナ'], 'キ': ['サ', 'チ', 'テ'],
  'チ': ['テ', 'キ', 'ケ'], 'テ': ['チ', 'ナ', 'ケ'],
  'ト': ['ヒ', 'ロ', 'コ'], 'ヒ': ['ト', 'セ', 'コ'],
  'コ': ['ロ', 'ヨ', 'ユ'], 'ロ': ['コ', 'ヨ', 'ク'], 'ヨ': ['コ', 'ロ', 'ム'], 'ユ': ['コ', 'ヨ', 'ロ'],
  'オ': ['ホ', 'ナ', 'テ'], 'ホ': ['オ', 'ナ', 'メ'], 'ハ': ['ホ', 'リ', 'バ'],
  'リ': ['ル', 'ハ', 'ソ'], 'ル': ['リ', 'レ', 'ハ'], 'レ': ['フ', 'ル', 'リ'],
  'イ': ['ト', 'ニ', 'リ'], 'ニ': ['エ', 'イ', 'コ'], 'エ': ['ニ', 'コ', 'モ'], 'モ': ['エ', 'キ', 'ヨ'],
  'ノ': ['ソ', 'ン', 'メ'], 'ミ': ['シ', 'ニ', 'ヨ'], 'カ': ['ナ', 'ク', 'タ'],
  'ジ': ['シ', 'ヂ', 'ズ'], 'ヂ': ['チ', 'ジ', 'ヅ'], 'ヅ': ['ツ', 'ズ', 'ヂ'], 'ズ': ['ス', 'ヅ', 'ジ'],
};

const TABLE_BASIC_KATAKANA = [
  ['ア', 'イ', 'ウ', 'エ', 'オ'],
  ['カ', 'キ', 'ク', 'ケ', 'コ'],
  ['サ', 'シ', 'ス', 'セ', 'ソ'],
  ['タ', 'チ', 'ツ', 'テ', 'ト'],
  ['ナ', 'ニ', 'ヌ', 'ネ', 'ノ'],
  ['ハ', 'ヒ', 'フ', 'ヘ', 'ホ'],
  ['マ', 'ミ', 'ム', 'メ', 'モ'],
  ['ヤ', '', 'ユ', '', 'ヨ'],
  ['ラ', 'リ', 'ル', 'レ', 'ロ'],
  ['ワ', '', '', '', 'ヲ'],
  ['ン', '', '', '', ''],
];

const TABLE_DAKU_KATAKANA = [
  ['ガ', 'ギ', 'グ', 'ゲ', 'ゴ'],
  ['ザ', 'ジ', 'ズ', 'ゼ', 'ゾ'],
  ['ダ', 'ヂ', 'ヅ', 'デ', 'ド'],
  ['バ', 'ビ', 'ブ', 'ベ', 'ボ'],
  ['パ', 'ピ', 'プ', 'ペ', 'ポ'],
];

/* =========================================================
   Vocabulário katakana — Fase 2 (montar palavras) e Fase 3 (significados)
   Mesma regra do hiragana: só caracteres da tabela acima
   (sem ャュョッ pequenos nem vogal longa ー), para que toda
   palavra possa ser montada com as cartas.
   ========================================================= */
const WORD_CATS_KATAKANA = {
  comida: '🍙 Comida',
  animais: '🐾 Animais',
  coisas: '🎒 Objetos',
  lugares: '🏙️ Lugares',
  paises: '🌎 Países',
  tecnologia: '📱 Tecnologia',
  lazer: '🎵 Lazer e cultura',
};

const WORDS_KATAKANA = [
  // Comida
  { k: 'トマト', r: 'tomato', pt: 'tomate', e: '🍅', cat: 'comida' },
  { k: 'サラダ', r: 'sarada', pt: 'salada', e: '🥗', cat: 'comida' },
  { k: 'パン', r: 'pan', pt: 'pão', e: '🍞', cat: 'comida' },
  { k: 'ピザ', r: 'piza', pt: 'pizza', e: '🍕', cat: 'comida' },
  { k: 'スシ', r: 'sushi', pt: 'sushi', e: '🍣', cat: 'comida' },
  { k: 'ライス', r: 'raisu', pt: 'arroz cozido', e: '🍚', cat: 'comida' },
  { k: 'ミルク', r: 'miruku', pt: 'leite', e: '🥛', cat: 'comida' },
  { k: 'バナナ', r: 'banana', pt: 'banana', e: '🍌', cat: 'comida' },
  { k: 'レモン', r: 'remon', pt: 'limão', e: '🍋', cat: 'comida' },
  { k: 'メロン', r: 'meron', pt: 'melão', e: '🍈', cat: 'comida' },
  { k: 'プリン', r: 'purin', pt: 'pudim', e: '🍮', cat: 'comida' },
  // Animais
  { k: 'ネコ', r: 'neko', pt: 'gato', e: '🐱', cat: 'animais' },
  { k: 'イヌ', r: 'inu', pt: 'cachorro', e: '🐶', cat: 'animais' },
  { k: 'ウサギ', r: 'usagi', pt: 'coelho', e: '🐰', cat: 'animais' },
  { k: 'クマ', r: 'kuma', pt: 'urso', e: '🐻', cat: 'animais' },
  { k: 'パンダ', r: 'panda', pt: 'panda', e: '🐼', cat: 'animais' },
  { k: 'ゴリラ', r: 'gorira', pt: 'gorila', e: '🦍', cat: 'animais' },
  { k: 'キリン', r: 'kirin', pt: 'girafa', e: '🦒', cat: 'animais' },
  { k: 'ゾウ', r: 'zou', pt: 'elefante', e: '🐘', cat: 'animais' },
  { k: 'ヘビ', r: 'hebi', pt: 'cobra', e: '🐍', cat: 'animais' },
  // Objetos
  { k: 'ペン', r: 'pen', pt: 'caneta', e: '🖊️', cat: 'coisas' },
  { k: 'カバン', r: 'kaban', pt: 'bolsa, mochila', e: '🎒', cat: 'coisas' },
  { k: 'ガラス', r: 'garasu', pt: 'vidro', e: '🪟', cat: 'coisas' },
  { k: 'グラス', r: 'gurasu', pt: 'copo', e: '🥛', cat: 'coisas' },
  { k: 'ドア', r: 'doa', pt: 'porta', e: '🚪', cat: 'coisas' },
  { k: 'カギ', r: 'kagi', pt: 'chave', e: '🔑', cat: 'coisas' },
  { k: 'ハサミ', r: 'hasami', pt: 'tesoura', e: '✂️', cat: 'coisas' },
  { k: 'メガネ', r: 'megane', pt: 'óculos', e: '👓', cat: 'coisas' },
  { k: 'トケイ', r: 'tokei', pt: 'relógio', e: '🕐', cat: 'coisas' },
  // Lugares
  { k: 'ホテル', r: 'hoteru', pt: 'hotel', e: '🏨', cat: 'lugares' },
  { k: 'レストラン', r: 'resutoran', pt: 'restaurante', e: '🍽️', cat: 'lugares' },
  { k: 'コンビニ', r: 'konbini', pt: 'loja de conveniência', e: '🏪', cat: 'lugares' },
  { k: 'ビル', r: 'biru', pt: 'prédio', e: '🏢', cat: 'lugares' },
  { k: 'トイレ', r: 'toire', pt: 'banheiro', e: '🚻', cat: 'lugares' },
  { k: 'バス', r: 'basu', pt: 'ônibus', e: '🚌', cat: 'lugares' },
  // Países
  { k: 'ブラジル', r: 'Burajiru', pt: 'Brasil', e: '🇧🇷', cat: 'paises' },
  { k: 'アメリカ', r: 'Amerika', pt: 'Estados Unidos', e: '🇺🇸', cat: 'paises' },
  { k: 'フランス', r: 'Furansu', pt: 'França', e: '🇫🇷', cat: 'paises' },
  { k: 'イタリア', r: 'Itaria', pt: 'Itália', e: '🇮🇹', cat: 'paises' },
  { k: 'カナダ', r: 'Kanada', pt: 'Canadá', e: '🇨🇦', cat: 'paises' },
  { k: 'ドイツ', r: 'Doitsu', pt: 'Alemanha', e: '🇩🇪', cat: 'paises' },
  // Tecnologia
  { k: 'スマホ', r: 'sumaho', pt: 'celular', e: '📱', cat: 'tecnologia' },
  { k: 'パソコン', r: 'pasokon', pt: 'computador', e: '💻', cat: 'tecnologia' },
  { k: 'テレビ', r: 'terebi', pt: 'televisão', e: '📺', cat: 'tecnologia' },
  { k: 'ラジオ', r: 'rajio', pt: 'rádio', e: '📻', cat: 'tecnologia' },
  { k: 'カメラ', r: 'kamera', pt: 'câmera', e: '📷', cat: 'tecnologia' },
  { k: 'アプリ', r: 'apuri', pt: 'aplicativo', e: '📲', cat: 'tecnologia' },
  { k: 'ビデオ', r: 'bideo', pt: 'vídeo', e: '📹', cat: 'tecnologia' },
  // Lazer e cultura
  { k: 'アニメ', r: 'anime', pt: 'anime', e: '🎬', cat: 'lazer' },
  { k: 'マンガ', r: 'manga', pt: 'mangá, quadrinhos', e: '📚', cat: 'lazer' },
  { k: 'カラオケ', r: 'karaoke', pt: 'karaokê', e: '🎤', cat: 'lazer' },
  { k: 'ピアノ', r: 'piano', pt: 'piano', e: '🎹', cat: 'lazer' },
  { k: 'ドラム', r: 'doramu', pt: 'bateria', e: '🥁', cat: 'lazer' },
  { k: 'ダンス', r: 'dansu', pt: 'dança', e: '💃', cat: 'lazer' },
  { k: 'ヨガ', r: 'yoga', pt: 'ioga', e: '🧘', cat: 'lazer' },
  { k: 'テニス', r: 'tenisu', pt: 'tênis', e: '🎾', cat: 'lazer' },
];

/* =========================================================
   Alfabetos do jogo — o app.js usa SCRIPTS[scriptAtual]
   para trocar dados, textos e progresso entre os dois.
   ========================================================= */
const SCRIPTS = {
  hiragana: {
    id: 'hiragana', name: 'Hiragana', kanaName: 'ひらがな', mark: 'ひ',
    chars: HIRAGANA, rows: ROWS, confusables: CONFUSABLES,
    tableBasic: TABLE_BASIC, tableDaku: TABLE_DAKU,
    words: WORDS, wordCats: WORD_CATS,
    rare: ['ぢ', 'づ', 'を'],           // fora dos distratores da Fase 2
    phaseIcons: ['あ', 'すし', '意'],
    demo: ['す', 'し', 'すし'],          // exemplo da Fase 2 na tela inicial
    exampleWord: ['ねこ', 'gato'],      // exemplo das abas da Fase 3
  },
  katakana: {
    id: 'katakana', name: 'Katakana', kanaName: 'カタカナ', mark: 'カ',
    chars: KATAKANA, rows: ROWS_KATAKANA, confusables: CONFUSABLES_KATAKANA,
    tableBasic: TABLE_BASIC_KATAKANA, tableDaku: TABLE_DAKU_KATAKANA,
    words: WORDS_KATAKANA, wordCats: WORD_CATS_KATAKANA,
    rare: ['ヂ', 'ヅ', 'ヲ'],
    phaseIcons: ['ア', 'スシ', '意'],
    demo: ['ス', 'シ', 'スシ'],
    exampleWord: ['ネコ', 'gato'],
  },
};
Object.values(SCRIPTS).forEach(sc => {
  sc.byKana = Object.fromEntries(sc.chars.map(h => [h.k, h]));
  sc.byWord = Object.fromEntries(sc.words.map(w => [w.k, w]));
});
