// ✏️ PERSONALIZE AQUI: textos, fotos, vales, bilhetes do pote etc.
const CONFIG = {
  // Nomes (aparecem no topo da página)
  nomeDele:  "Matheus",
  nomeDela:  "Maria",

  // Como você chama ela (usado na carta e nas mensagens)
  apelido: "minha carrapatinha",

  // Data em que vocês começaram a namorar (ano, mês, dia)
  inicio: { ano: 2025, mes: 12, dia: 12 },

  // Música de fundo: coloque um arquivo "musica.mp3" nesta pasta.
  // Se não quiser música, deixe "" (vazio).
  musica: "musica.mp3",

  // A carta (vai aparecendo como se estivesse sendo digitada).
  carta:
`Hoje faz um ano que a minha vida ganhou outra cor.

Um ano de risadas bobas, de conversas que não queriam acabar, de abraços que viraram meu lugar favorito no mundo.

Obrigado por cada dia ao meu lado, por me entender até quando eu não falo nada, e por me fazer querer ser alguém melhor todos os dias.

Se esse foi só o primeiro ano, eu mal posso esperar pelos próximos.

Eu te amo hoje, amanhã e em todos os dias que vierem.`,
  assinatura: "Com todo o meu amor, Matheus ❤",

  // Fotos: coloque os arquivos na pasta "fotos" e ajuste os nomes e as legendas.
  // Se a foto não existir, aparece um espaço rosa lembrando de colocar a foto.
  fotos: [
    { arquivo: "fotos/01.jpg",  data: "Dez/2025",   legenda: "O dia em que eu te pedi em namoro 💍" },
    { arquivo: "fotos/02.jpeg", data: "21/12/2025", legenda: "Nosso aniversário “na mesma data” 🎂" },
    { arquivo: "fotos/07.jpeg", data: "Dez/2025",   legenda: "Um dia de praia com você 🌊" },
    { arquivo: "fotos/04.jpeg", data: "Mar/2026",   legenda: "Seu dia de skin care… em mim 😂" },
    { arquivo: "fotos/03.jpeg", data: "Jun/2026",   legenda: "Futebol por você (e eu nem gosto) ⚽" },
    { arquivo: "fotos/06.jpeg", data: "Jun/2026",   legenda: "Juntos na União do Vegetal 🌿" },
    { arquivo: "fotos/05.jpeg", data: "Ago/2026",   legenda: "TCC aprovado com 10! 🎓" },
    { arquivo: "fotos/08.jpeg", data: "Ago/2026",   legenda: "Amo o seu sorriso, e amo você muito mais ❤" },
  ],

  // GIFs: coloque arquivos .gif na pasta "gifs" e liste aqui.
  // (Opcional: as 4 animações fofas já aparecem sem precisar de nenhum gif.)
  gifs: [
    // "gifs/abraco.gif",
    // "gifs/beijo.gif",
  ],

  // Linha do tempo: momentos marcantes do relacionamento.
  momentos: [
    { quando: "Dez/2025", titulo: "O pedido", texto: "O dia em que eu te pedi em namoro e você disse sim. O começo de tudo." },
    { quando: "21/Dez/2025", titulo: "Nosso aniversário “na mesma data”", texto: "Nem dez dias de namoro e a gente já descobriu que até o calendário sabia que a gente combinava." },
    { quando: "Dez/2025", titulo: "Um dia de praia", texto: "Sol, mar e você do meu lado. Precisa de mais alguma coisa?" },
    { quando: "Jan/2026", titulo: "Nosso primeiro Ano Novo juntos", texto: "A virada de 2025 para 2026 ao seu lado. O melhor jeito de começar um ano." },
    { quando: "Mar/2026", titulo: "Skin care... em mim 😂", texto: "O dia em que eu virei seu cliente de skin care. E, confesso, até gostei." },
    { quando: "Jun/2026", titulo: "Futebol (mesmo eu não gostando)", texto: "Porque qualquer programa vira o meu favorito quando é com você." },
    { quando: "Jun/2026", titulo: "Juntos na União do Vegetal", texto: "Um dia especial, lado a lado." },
    { quando: "Ago/2026", titulo: "TCC aprovado com 10", texto: "Eu vi de pertinho o quanto você se dedicou. Te ver brilhar com nota máxima foi uma das maiores alegrias do meu ano." },
    { quando: "Dez/2026", titulo: "1 ano!", texto: "E isso é só o começo da nossa história." },
  ],

  // Razões pelas quais eu te amo (ela vira as cartinhas tocando nelas)
  razoes: [
    "Seu sorriso, que melhora qualquer dia ruim",
    "O jeito que você me olha",
    "Seu abraço, que é a minha casa",
    "Sua risada (principalmente das minhas piadas ruins)",
    "Você me faz querer ser melhor",
    "Seu cuidado com as pessoas",
    "A paz que eu sinto do seu lado",
    "Porque com você tudo fica mais leve",
    "Seus olhos",
    "O jeito que a gente vive agarradinho (minha carrapatinha!)",
    "Simplesmente por você ser você",
  ],

  // Frases que aparecem ao tocar no botão
  frases: [
    "Em um mar de pessoas, meus olhos sempre vão procurar você.",
    "Você é o meu lugar favorito no mundo.",
    "Se eu tivesse que escolher de novo, eu escolheria você. Em todas as vidas.",
    "Te amar é a coisa mais fácil que eu já fiz.",
    "Meu dia só fica completo quando tem você nele.",
    "Contigo, até o silêncio é bom.",
    "Você chegou e fez morada no meu coração.",
    "Um ano ao seu lado e ainda sinto borboletas no estômago.",
    "Você é a minha resposta preferida para tudo.",
    "Minha carrapatinha: grudou em mim e eu nunca mais quero que solte.",
    "Eu não sei o que o futuro guarda, mas sei que quero você nele.",
    "Amar você é o meu melhor hábito.",
    "Obrigado por ser minha calma e minha bagunça favorita.",
  ],

  // Promessas para o próximo ano
  promessas: [
    "Continuar te fazendo rir todos os dias",
    "Estar do seu lado nos dias bons e nos difíceis",
    "Criar muitas memórias novas com você",
    "Nunca deixar de te dizer o quanto eu te amo",
    "Te escolher, de novo e de novo, todos os dias",
  ],

  // ---------- TRAVA ----------
  // A página fica trancada (com contagem regressiva) até esta data e hora.
  // Para VOCÊ ver a página antes, abra o link com ?previa no final.
  //   Ex.: https://seuusuario.github.io/feliz-1-ano/?previa
  // Para desligar a trava, troque por:  travarAte: null,
  travarAte: { ano: 2026, mes: 12, dia: 12, hora: 0 },

  // Senha pedida quando a data chegar. Deixe "" (vazio) para não pedir senha.
  // Ex.: senha: "12122025"  (ela pode digitar com ou sem barras: 12/12/2025)
  senha: "",
  dicaSenha: "Dica: a data em que tudo começou 💕",

  // ---------- ABRA QUANDO... ----------
  abraQuando: [
    { emoji: "🥺", titulo: "estiver com saudade", mensagem:
`Fecha os olhos e lembra do nosso último abraço. Sentiu?

Eu também tô com saudade agora, pode ter certeza. Me manda uma mensagem, que logo, logo eu tô aí te apertando.

Saudade é só o amor lembrando que você é importante demais pra mim.` },
    { emoji: "🌧️", titulo: "estiver triste", mensagem:
`Ei, carrapatinha. Dias ruins existem, mas eles passam, e eu vou estar do seu lado em todos eles.

Você é muito mais forte do que imagina. Respira fundo, bebe uma água e me chama.

Eu quero cuidar de você.` },
    { emoji: "🌙", titulo: "não conseguir dormir", mensagem:
`Imagina eu do seu lado fazendo cafuné até você pegar no sono...

Agora pensa numa coisa boa que a gente vai fazer junto em breve.

Boa noite, meu amor. Sonha comigo (de preferência).` },
    { emoji: "😂", titulo: "quiser rir", mensagem:
`Lembra que você namora alguém que te chama de carrapatinha e fez um site cheio de carrapatos desenhados pra te declarar amor.

Pronto, já pode rir. 😄` },
    { emoji: "💔", titulo: "a gente brigar", mensagem:
`Se a gente brigou, saiba que nem por um segundo eu deixei de te amar.

Nenhuma briga é maior do que o que a gente tem. Eu prefiro ficar bem com você do que ter razão.

Vem cá, vamos conversar com calma?` },
    { emoji: "🌷", titulo: "duvidar de si mesma", mensagem:
`Você é linda, inteligente e incrível, mesmo nos dias em que não se sente assim.

Eu te escolhi, e te escolho de novo todos os dias. Nunca duvide disso.` },
    { emoji: "🫂", titulo: "quiser saber por que é minha carrapatinha", mensagem:
`Porque a gente vive agarradinho um no outro.

Grudou, não solta mais. E eu não quero que solte nunca.

Pode grudar o quanto quiser: esse lugar do meu lado é seu.` },
    { emoji: "❤️", titulo: "quiser saber o quanto eu te amo", mensagem:
`Mais do que ontem e menos do que amanhã.

Todos os dias. Sem exceção.` },
  ],

  // ---------- VALES-PRESENTE ----------
  // Quando ela resgata um vale, aparece o carimbo "RESGATADO".
  // Se quiser receber um aviso no WhatsApp quando ela resgatar, coloque seu número
  // com 55 + DDD, só números. Ex.: whatsapp: "5575999999999"
  whatsapp: "5575988660943",
  vales: [
    { emoji: "🍝", titulo: "Vale um jantar romântico", detalhe: "No lugar que você escolher" },
    { emoji: "🎬", titulo: "Vale escolher o filme", detalhe: "Sem nenhuma reclamação (prometo tentar)" },
    { emoji: "💆‍♀️", titulo: "Vale uma massagem", detalhe: "30 minutos, sem pressa" },
    { emoji: "🫂", titulo: "Vale um dia de carrapatinha grudada", detalhe: "Eu não saio de perto o dia inteiro" },
    { emoji: "🍫", titulo: "Vale um docinho surpresa", detalhe: "É só pedir, a qualquer hora" },
    { emoji: "🏳️", titulo: "Vale ganhar uma discussão", detalhe: "Use com sabedoria 😅" },
    { emoji: "🌅", titulo: "Vale um passeio surpresa", detalhe: "Eu planejo tudo, você só aproveita" },
    { emoji: "💋", titulo: "Vale beijos ilimitados", detalhe: "Válido pra sempre" },
  ],

  // ---------- POTE DE MENSAGENS DIÁRIAS ----------
  // 365 bilhetinhos, um para cada dia (muda à meia-noite), de 12/12/2026 a 11/12/2027.
  // A data de cada um está no comentário ao lado. Depois de 1 ano, a lista recomeça.
  pote: [
    "Hoje faz 1 ano que você é minha, e eu sou seu. Feliz nosso dia! 🎉",  // 12/12/2026
    "Bom dia pra mulher mais linda do mundo. Sim, você.",  // 13/12/2026
    "Lembrete do dia: eu te amo. Só isso. Pode seguir seu dia sorrindo.",  // 14/12/2026
    "Se hoje estiver difícil, lembra: tem um carrapatinho torcendo por você.",  // 15/12/2026
    "Seu sorriso é a minha parte favorita do dia.",  // 16/12/2026
    "Me manda uma foto sua agora. É uma ordem do pote. 📸",  // 17/12/2026
    "Hoje vale um abraço de 10 segundos. Cobra quando me ver.",  // 18/12/2026
    "Você é minha pessoa favorita em qualquer lugar do mundo.",  // 19/12/2026
    "Obrigado por existir e por ter escolhido ficar do meu lado.",  // 20/12/2026
    "Feliz aniversário pra nós dois! 🎂 Que sorte a minha dividir até a data do aniversário com a mulher da minha vida.",  // 21/12/2026
    "Você fica linda até de skin care. Principalmente quando passa em mim. 😂",  // 22/12/2026
    "Bilhete oficial: hoje você tem direito a um beijo extra. 💋",  // 23/12/2026
    "Véspera de Natal. Meu pedido pro Papai Noel já foi atendido faz tempo: você. 🎄",  // 24/12/2026
    "Feliz Natal, carrapatinha! O melhor presente que eu já ganhei foi você. 🎁",  // 25/12/2026
    "Eu ainda sinto borboletas quando você chega.",  // 26/12/2026
    "A melhor decisão que eu tomei foi te pedir em namoro.",  // 27/12/2026
    "Você é forte, capaz e incrível. Nunca esquece disso.",  // 28/12/2026
    "Hoje eu te escolheria de novo. Amanhã também.",  // 29/12/2026
    "Com você, até um dia comum vira lembrança boa.",  // 30/12/2026
    "Último dia do ano. Obrigado por ter feito de 2026 o melhor ano da minha vida.",  // 31/12/2026
    "Feliz 2027! Nosso segundo Ano Novo juntos. Que venham muitos outros. 🥂",  // 01/01/2027
    "Saudade de você mesmo quando a gente acabou de se ver.",  // 02/01/2027
    "Me liga só pra dizer oi. O pote mandou. 📞",  // 03/01/2027
    "Te amo mais que futebol. (Tá, isso não é difícil.) Te amo mais que tudo.",  // 04/01/2027
    "Você é minha calmaria nos dias de bagunça.",  // 05/01/2027
    "Grudadinha em mim é o seu lugar. Não esquece. 🫂",  // 06/01/2027
    "Hoje é dia de você se cuidar com carinho. Você merece.",  // 07/01/2027
    "Eu admiro demais a mulher que você é.",  // 08/01/2027
    "Cada dia ao seu lado é um presente que eu nem sabia que precisava.",  // 09/01/2027
    "Você + eu = a melhor dupla que existe.",  // 10/01/2027
    "Sorria! Alguém (eu) está pensando em você agora.",  // 11/01/2027
    "Feliz mesversário! Hoje são 13 meses de nós dois. E eu ainda me apaixono por você todo dia. 💕",  // 12/01/2027
    "Se eu pudesse, te dava o mundo. Como não dá, te dou meu coração inteiro.",  // 13/01/2027
    "Hoje é um ótimo dia pra planejar nosso próximo passeio. Escolhe o lugar!",  // 14/01/2027
    "Eu amo o jeito que você fala, ri, pensa... Amo você inteira.",  // 15/01/2027
    "Você é a mulher da minha vida. Sempre foi você.",  // 16/01/2027
    "Bebe água, carrapatinha. Eu preciso de você bem hidratada e feliz. 💧",  // 17/01/2027
    "Você tem o abraço mais gostoso do planeta. Fato científico.",  // 18/01/2027
    "Se você estiver lendo isso, saiba que eu tô com saudade.",  // 19/01/2027
    "Hoje eu acordei pensando em você. Ontem também. Amanhã, com certeza.",  // 20/01/2027
    "Você é o meu \"deu tudo certo\".",  // 21/01/2027
    "Quando eu digo \"te amo\", ainda é pouco pra tudo que eu sinto.",  // 22/01/2027
    "O mundo fica mais bonito quando você sorri. Sorri aí.",  // 23/01/2027
    "Eu gosto de você em todas as versões: arrumada, de pijama, com sono, brava...",  // 24/01/2027
    "Seu cheiro é o meu cheiro favorito.",  // 25/01/2027
    "Já te disse hoje que você é linda? Então tá dito.",  // 26/01/2027
    "Missão do dia: me dar um beijo assim que me ver. 💋",  // 27/01/2027
    "Lembra do dia do pedido? Eu lembro de cada segundo.",  // 28/01/2027
    "Eu tirei a sorte grande quando você apareceu.",  // 29/01/2027
    "Você é minha paz, minha bagunça e meu lugar seguro.",  // 30/01/2027
    "Não importa o dia que você teve: no final dele, tem eu te esperando.",  // 31/01/2027
    "Você é a melhor parte da minha rotina.",  // 01/02/2027
    "Eu sou fã número 1 de você. Com carteirinha.",  // 02/02/2027
    "Amo quando você ri das minhas piadas sem graça. É amor de verdade.",  // 03/02/2027
    "Hoje você vai brilhar. Eu sei.",  // 04/02/2027
    "Te amar é a coisa mais fácil que eu já fiz.",  // 05/02/2027
    "Que sorte a minha ter você grudadinha em mim.",  // 06/02/2027
    "Você deixa tudo mais leve.",  // 07/02/2027
    "Pensa num carrapatinho apaixonado. Pronto, sou eu.",  // 08/02/2027
    "Seus olhos são o lugar onde eu mais gosto de me perder.",  // 09/02/2027
    "Hoje o pote decretou: dia de elogio. Você é maravilhosa.",  // 10/02/2027
    "Nada me deixa mais feliz do que te ver feliz.",  // 11/02/2027
    "Feliz mesversário! Hoje são 14 meses de nós dois. E eu ainda me apaixono por você todo dia. 💕",  // 12/02/2027
    "Você é a minha resposta preferida pra tudo.",  // 13/02/2027
    "Contigo, até o silêncio é bom.",  // 14/02/2027
    "Seu abraço resolve qualquer coisa. Já testei.",  // 15/02/2027
    "Hoje é dia de cafuné. Pode cobrar.",  // 16/02/2027
    "Eu te amo do tamanho do universo. E um pouquinho mais.",  // 17/02/2027
    "Você é a primeira pessoa pra quem eu quero contar as coisas boas.",  // 18/02/2027
    "E também a primeira que eu procuro nas coisas ruins.",  // 19/02/2027
    "Qualquer lugar vira casa se você estiver lá.",  // 20/02/2027
    "Você me faz querer ser alguém melhor todos os dias.",  // 21/02/2027
    "Hoje eu quero te ouvir falar sobre o seu dia. Todos os detalhes.",  // 22/02/2027
    "Se eu fosse um bilhete, eu queria ser sempre o escolhido por você.",  // 23/02/2027
    "Você é incrível e eu não canso de repetir.",  // 24/02/2027
    "Ei, você! Sim, você. Eu te amo.",  // 25/02/2027
    "Sabe aquela música que te lembra a gente? Escuta ela hoje. 🎶",  // 26/02/2027
    "Te dou um dia de folga das preocupações. Deixa que eu cuido.",  // 27/02/2027
    "Você é a minha pessoa. Simples assim.",  // 28/02/2027
    "Fecha os olhos e imagina eu te dando um cheiro no pescoço. Pronto. 😳",  // 01/03/2027
    "Eu amo nossa risada junta.",  // 02/03/2027
    "Meu dia só fica completo quando tem você nele.",  // 03/03/2027
    "Você ilumina qualquer lugar que entra.",  // 04/03/2027
    "Obrigado por cuidar de mim do seu jeito.",  // 05/03/2027
    "Hoje vale um \"eu te amo\" por áudio. Manda aí. 🎙️",  // 06/03/2027
    "Você é linda por fora e mais ainda por dentro.",  // 07/03/2027
    "Feliz Dia da Mulher pra mulher mais incrível que eu conheço. 🌷",  // 08/03/2027
    "Amo até o seu jeito de ficar brava. (Mas não fica, tá?) 😅",  // 09/03/2027
    "O pote informa: você é a namorada mais incrível do mundo.",  // 10/03/2027
    "Se eu pudesse escolher qualquer pessoa no mundo, escolheria você. Sempre.",  // 11/03/2027
    "Feliz mesversário! Hoje são 15 meses de nós dois. E eu ainda me apaixono por você todo dia. 💕",  // 12/03/2027
    "Você é meu sonho que deu certo.",  // 13/03/2027
    "A gente combina até no aniversário. Destino, né?",  // 14/03/2027
    "Hoje é dia de você fazer algo só pra você. Você merece.",  // 15/03/2027
    "Eu acredito em você mais do que você imagina.",  // 16/03/2027
    "Cada \"bom dia\" seu melhora meu dia inteiro.",  // 17/03/2027
    "Você é minha melhor amiga e o amor da minha vida.",  // 18/03/2027
    "Já pensou em nós dois velhinhos? Eu já. E é lindo.",  // 19/03/2027
    "Um beijo pra você. Outro. E mais um. 😘",  // 20/03/2027
    "Se o dia estiver cinza, lembra que você é o meu sol.",  // 21/03/2027
    "Amo seu jeito de cuidar das pessoas.",  // 22/03/2027
    "Você é minha melhor companhia pra qualquer programa.",  // 23/03/2027
    "Até futebol fica bom quando é do seu lado. ⚽",  // 24/03/2027
    "Hoje o pote quer saber: o que te fez sorrir hoje? Me conta.",  // 25/03/2027
    "Sou completamente bobo por você.",  // 26/03/2027
    "Você é o carinho que eu sempre quis.",  // 27/03/2027
    "Feliz Páscoa! Você é mais doce que qualquer chocolate. 🐣🍫",  // 28/03/2027
    "Nada é tão bom quanto chegar e te encontrar.",  // 29/03/2027
    "O amor que eu sinto por você só cresce.",  // 30/03/2027
    "Você é o motivo do meu sorriso bobo no meio do dia.",  // 31/03/2027
    "Respira fundo. Você dá conta. E eu tô do seu lado.",  // 01/04/2027
    "Hoje eu agradeço por ter você.",  // 02/04/2027
    "Você é o melhor capítulo da minha história.",  // 03/04/2027
    "Me lembra de te dar um abraço apertado hoje.",  // 04/04/2027
    "Você é a minha favorita. Em tudo.",  // 05/04/2027
    "Eu queria estar aí agora só pra te dar um beijo.",  // 06/04/2027
    "Amo você nos dias bons, e mais ainda nos difíceis.",  // 07/04/2027
    "Seu nome é o meu pensamento favorito.",  // 08/04/2027
    "Você é muito mais do que eu pedi. É tudo que eu precisava.",  // 09/04/2027
    "Carrapatinha: substantivo feminino. A pessoa mais grudenta e amada do mundo.",  // 10/04/2027
    "Bilhete premiado! Vale um docinho surpresa. 🍫",  // 11/04/2027
    "Feliz mesversário! Hoje são 16 meses de nós dois. E eu ainda me apaixono por você todo dia. 💕",  // 12/04/2027
    "Você deixa meu coração quentinho.",  // 13/04/2027
    "A gente é time. Sempre.",  // 14/04/2027
    "Te amo de segunda a segunda. Inclusive feriados.",  // 15/04/2027
    "Você é a pessoa que eu quero do lado em todas as fases da vida.",  // 16/04/2027
    "Hoje é um bom dia pra ser feliz. Começa sorrindo.",  // 17/04/2027
    "Você não precisa ser perfeita. Pra mim, você já é.",  // 18/04/2027
    "Lembra de descansar. Até as estrelas precisam.",  // 19/04/2027
    "Ter você é o meu maior presente.",  // 20/04/2027
    "Seu beijo é o meu lugar preferido.",  // 21/04/2027
    "Amo quando você segura minha mão.",  // 22/04/2027
    "Você é meu porto seguro.",  // 23/04/2027
    "Que tal um encontro hoje? Nem que seja por videochamada.",  // 24/04/2027
    "Você é aquela pessoa que faz tudo valer a pena.",  // 25/04/2027
    "Eu amo cada detalhe seu. Até os que você não gosta.",  // 26/04/2027
    "Você é a definição de lindeza.",  // 27/04/2027
    "Se precisar de alguém hoje, eu tô aqui. Sempre.",  // 28/04/2027
    "Seu riso é a minha música favorita.",  // 29/04/2027
    "Amo te ver feliz com as suas conquistas.",  // 30/04/2027
    "Você é capaz de tudo o que quiser. Já provou isso com o 10 no TCC! 🎓",  // 01/05/2027
    "Lembra que tem alguém que te acha incrível todos os dias.",  // 02/05/2027
    "Hoje eu só quero você grudadinha em mim.",  // 03/05/2027
    "Você é minha prioridade.",  // 04/05/2027
    "Obrigado pela paciência comigo. Eu sei que às vezes não é fácil.",  // 05/05/2027
    "Prometo continuar te fazendo rir.",  // 06/05/2027
    "O pote diz: hoje é dia de dançar juntos. Nem que seja na cozinha. 💃",  // 07/05/2027
    "Você é o meu lugar favorito no mundo.",  // 08/05/2027
    "Cada momento com você vira memória boa.",  // 09/05/2027
    "Você me entende até quando eu não falo nada.",  // 10/05/2027
    "Que bom que você existe.",  // 11/05/2027
    "Feliz mesversário! Hoje são 17 meses de nós dois. E eu ainda me apaixono por você todo dia. 💕",  // 12/05/2027
    "Hoje é dia de você se olhar no espelho e ver o que eu vejo: uma mulher incrível.",  // 13/05/2027
    "Você é o abraço que eu procuro no fim do dia.",  // 14/05/2027
    "O amor da minha vida tem nome: o seu.",  // 15/05/2027
    "Eu sinto sua falta em cada intervalo do meu dia.",  // 16/05/2027
    "Você é meu sonho bom acordado.",  // 17/05/2027
    "Amo como você se dedica a tudo que faz.",  // 18/05/2027
    "Hoje você merece ouvir: você é especial demais.",  // 19/05/2027
    "Se a saudade bater, me chama. Eu chego.",  // 20/05/2027
    "Você torna tudo mais bonito.",  // 21/05/2027
    "Você é minha calma e minha alegria.",  // 22/05/2027
    "Dia de lembrar a praia: sol, mar e você. Bora repetir? 🌊",  // 23/05/2027
    "Eu te escolho. Hoje, amanhã e sempre.",  // 24/05/2027
    "Você é meu presente favorito do universo.",  // 25/05/2027
    "Você é a pessoa mais linda que eu conheço. Por dentro e por fora.",  // 26/05/2027
    "Vale um filme hoje, e você escolhe. 🎬",  // 27/05/2027
    "Seu coração é lindo demais.",  // 28/05/2027
    "Me sinto em casa quando estou com você.",  // 29/05/2027
    "Você é meu motivo de gratidão diário.",  // 30/05/2027
    "Hoje é dia de rir à toa. Começa lembrando de mim com a máscara de skin care. 😂",  // 31/05/2027
    "Amo cada pedacinho da nossa história.",  // 01/06/2027
    "Você sabe que é amada? Muito, muito, muito.",  // 02/06/2027
    "Se for pra grudar, gruda em mim. 🫂",  // 03/06/2027
    "Você é minha melhor escolha.",  // 04/06/2027
    "A vida ficou mais colorida depois de você.",  // 05/06/2027
    "Sou grato por cada dia com você.",  // 06/06/2027
    "Você é forte até nos dias em que se sente fraca.",  // 07/06/2027
    "Eu tô sempre do seu lado. Mesmo de longe.",  // 08/06/2027
    "Você merece todo o amor do mundo. E eu tento te dar um pouquinho dele todo dia.",  // 09/06/2027
    "Pensa em mim hoje às 12:12. Eu vou estar pensando em você. ⏰",  // 10/06/2027
    "Amo seu jeitinho.",  // 11/06/2027
    "Feliz Dia dos Namorados! E feliz 1 ano e meio! 💘 Cada dia contigo vale a pena.",  // 12/06/2027
    "Você é o melhor \"sim\" que eu já ouvi.",  // 13/06/2027
    "Hoje o pote quer um selfie nosso. 📸",  // 14/06/2027
    "Você é a minha inspiração.",  // 15/06/2027
    "Te amo mais do que ontem. Amanhã, mais ainda.",  // 16/06/2027
    "Você é tudo que eu sempre quis e nem sabia.",  // 17/06/2027
    "Quando estou com você, o tempo voa.",  // 18/06/2027
    "Tô contando as horas pra te ver.",  // 19/06/2027
    "Você é meu bem mais precioso.",  // 20/06/2027
    "Hoje vale uma massagem nos pés. Pode cobrar. 💆‍♀️",  // 21/06/2027
    "Amo seus abraços demorados.",  // 22/06/2027
    "Você me faz bem.",  // 23/06/2027
    "Você é luz.",  // 24/06/2027
    "Quero colecionar momentos com você.",  // 25/06/2027
    "Hoje é dia de você ouvir: você é suficiente.",  // 26/06/2027
    "Nada se compara a você.",  // 27/06/2027
    "Você é meu par perfeito.",  // 28/06/2027
    "Amo a nossa conexão.",  // 29/06/2027
    "Você me completa de um jeito que nem sei explicar.",  // 30/06/2027
    "Lembra: não existe \"não era pra ser\". Com você, é pra ser.",  // 01/07/2027
    "Obrigado por ser exatamente quem você é.",  // 02/07/2027
    "Seu \"eu te amo\" é o meu som favorito.",  // 03/07/2027
    "Hoje é dia de mimo. O que você quer? 🎁",  // 04/07/2027
    "Você é o meu final feliz e o meu recomeço todo dia.",  // 05/07/2027
    "Eu admiro sua força.",  // 06/07/2027
    "Eu admiro sua doçura.",  // 07/07/2027
    "Eu admiro sua inteligência.",  // 08/07/2027
    "Você merece descansar. Tira um tempinho hoje.",  // 09/07/2027
    "Grudadinhos até o fim. Combinado? 🤝",  // 10/07/2027
    "Você é a estrela mais bonita do meu céu. ⭐",  // 11/07/2027
    "Feliz mesversário! Hoje são 19 meses de nós dois. E eu ainda me apaixono por você todo dia. 💕",  // 12/07/2027
    "Meu coração é todinho seu.",  // 13/07/2027
    "Você é minha pessoa preferida pra não fazer nada junto.",  // 14/07/2027
    "Amo te ver dormindo. Parece um anjinho (até roncar). 😂",  // 15/07/2027
    "Hoje vale um passeio sem destino. Só eu e você.",  // 16/07/2027
    "Você é linda até de cara amassada.",  // 17/07/2027
    "Eu sou muito feliz com você.",  // 18/07/2027
    "Você faz meu coração acelerar até hoje.",  // 19/07/2027
    "Cuidar de você é o meu prazer.",  // 20/07/2027
    "Você é meu amor e minha melhor amizade.",  // 21/07/2027
    "Hoje é dia de comida gostosa juntos. Escolhe! 🍕",  // 22/07/2027
    "Você é especial em tudo que faz.",  // 23/07/2027
    "Te amo nos detalhes.",  // 24/07/2027
    "Você é a prova de que coisas boas acontecem.",  // 25/07/2027
    "Nenhuma distância diminui o que eu sinto.",  // 26/07/2027
    "Você é o melhor da minha vida.",  // 27/07/2027
    "Amo planejar o futuro com você.",  // 28/07/2027
    "Você é meu presente e meu futuro.",  // 29/07/2027
    "Hoje o pote mandou: me manda um coração no WhatsApp. ❤️",  // 30/07/2027
    "Você é a dona do meu sorriso.",  // 31/07/2027
    "O que você quiser fazer hoje, eu topo.",  // 01/08/2027
    "Você é o motivo de eu acreditar no amor.",  // 02/08/2027
    "Amo nossas conversas sem fim.",  // 03/08/2027
    "Você me faz sentir o homem mais sortudo do mundo.",  // 04/08/2027
    "Se o dia pesar, divide comigo.",  // 05/08/2027
    "Você é preciosa.",  // 06/08/2027
    "Te amo com todas as letras: T-E A-M-O.",  // 07/08/2027
    "Seja gentil com você hoje. Do mesmo jeito que você é com todo mundo.",  // 08/08/2027
    "Você é a minha melhor notícia.",  // 09/08/2027
    "Amo quando você me chama pelo apelido.",  // 10/08/2027
    "Você é tudo de bom.",  // 11/08/2027
    "Feliz mesversário! Hoje são 20 meses de nós dois. E eu ainda me apaixono por você todo dia. 💕",  // 12/08/2027
    "Hoje vale um beijo de cinema. 🎬💋",  // 13/08/2027
    "Eu quero estar em todos os seus próximos capítulos.",  // 14/08/2027
    "Você é a minha casa.",  // 15/08/2027
    "Amo o brilho dos seus olhos quando fala do que gosta.",  // 16/08/2027
    "Você merece o mundo.",  // 17/08/2027
    "Hoje é dia de agradecer: obrigado por me amar.",  // 18/08/2027
    "Você é a minha certeza.",  // 19/08/2027
    "Gruda mais um pouquinho. Ainda cabe. 🫂",  // 20/08/2027
    "Amo você de um jeito que não cabe em bilhete.",  // 21/08/2027
    "Você é o meu raio de sol.",  // 22/08/2027
    "Você sempre consegue me fazer sorrir.",  // 23/08/2027
    "Vale uma foto bonita sua hoje. Já sei que vai ser linda. 📸",  // 24/08/2027
    "Você é o melhor presente que a vida me deu.",  // 25/08/2027
    "Eu te amo mais a cada dia que passa.",  // 26/08/2027
    "Você é minha melhor parte.",  // 27/08/2027
    "Amo como você me olha.",  // 28/08/2027
    "Você é incrível e pronto.",  // 29/08/2027
    "Lembra de sorrir. Fica tão linda.",  // 30/08/2027
    "Hoje vale um abraço por trás, daqueles bem apertados.",  // 31/08/2027
    "Você é a mais linda de todas.",  // 01/09/2027
    "Amor da minha vida, bom dia! ☀️",  // 02/09/2027
    "Você é a resposta das minhas perguntas.",  // 03/09/2027
    "Você me ensina a ser melhor.",  // 04/09/2027
    "Seu carinho me desmonta.",  // 05/09/2027
    "Hoje vale escolher a música no carro. 🎶",  // 06/09/2027
    "Você é perfeita pra mim.",  // 07/09/2027
    "Amo cada momento ao seu lado.",  // 08/09/2027
    "Você é a pessoa mais importante da minha vida.",  // 09/09/2027
    "Nosso amor é o meu lugar preferido.",  // 10/09/2027
    "Você é meu tudo.",  // 11/09/2027
    "Feliz mesversário! Hoje são 21 meses de nós dois. E eu ainda me apaixono por você todo dia. 💕",  // 12/09/2027
    "Meu coração bate mais forte por você.",  // 13/09/2027
    "Hoje é dia de comer algo gostoso sem culpa. 🍰",  // 14/09/2027
    "Te amo e vou continuar te amando.",  // 15/09/2027
    "Você é o abraço que me cura.",  // 16/09/2027
    "Amo nossa intimidade.",  // 17/09/2027
    "Você é meu melhor plano.",  // 18/09/2027
    "Se hoje faltar coragem, pega a minha emprestada.",  // 19/09/2027
    "Você é a mulher mais linda que eu já vi.",  // 20/09/2027
    "Seu amor me transforma.",  // 21/09/2027
    "Amo quando você fica grudadinha em mim no sofá.",  // 22/09/2027
    "Você é rara.",  // 23/09/2027
    "Hoje é dia de assistir algo juntinhos. 🛋️",  // 24/09/2027
    "Você é minha paixão.",  // 25/09/2027
    "Te amar é minha melhor escolha.",  // 26/09/2027
    "Você é minha fortaleza.",  // 27/09/2027
    "Amo seu jeito único de ser.",  // 28/09/2027
    "Você é tudo o que eu admiro.",  // 29/09/2027
    "Hoje vale um jantar à luz de velas. Nem que seja miojo. 🕯️😂",  // 30/09/2027
    "Você faz o meu mundo girar.",  // 01/10/2027
    "Amo te fazer rir.",  // 02/10/2027
    "Você é meu coração fora do peito.",  // 03/10/2027
    "Pensei em você agora. E agora. E agora de novo.",  // 04/10/2027
    "Você é a melhor coisa que me aconteceu.",  // 05/10/2027
    "Hoje vale ficar abraçadinho sem pressa nenhuma.",  // 06/10/2027
    "Seu sorriso é meu remédio.",  // 07/10/2027
    "Você é poesia.",  // 08/10/2027
    "Amo nós dois.",  // 09/10/2027
    "Você é linda em todos os sentidos.",  // 10/10/2027
    "Tem dias que eu só penso: que sorte a minha.",  // 11/10/2027
    "Feliz mesversário! Hoje são 22 meses de nós dois. E eu ainda me apaixono por você todo dia. 💕",  // 12/10/2027
    "Hoje vale um elogio sincero: você é maravilhosa.",  // 13/10/2027
    "Você é meu presente diário.",  // 14/10/2027
    "Amo dividir a vida com você.",  // 15/10/2027
    "Você é o meu lugar de paz.",  // 16/10/2027
    "Seu amor é o que me move.",  // 17/10/2027
    "Hoje vale uma surpresa. Fica de olho. 👀",  // 18/10/2027
    "Você é a mais especial.",  // 19/10/2027
    "Te amo até a lua e de volta. 🌙",  // 20/10/2027
    "Você é a minha alegria.",  // 21/10/2027
    "Amo cada segundo contigo.",  // 22/10/2027
    "Você me faz feliz de verdade.",  // 23/10/2027
    "Hoje vale um \"boa noite\" bem caprichado.",  // 24/10/2027
    "Você é linda demais, sério.",  // 25/10/2027
    "Seus abraços são o meu refúgio.",  // 26/10/2027
    "Amo construir a vida com você.",  // 27/10/2027
    "Você é meu melhor amor.",  // 28/10/2027
    "Lembrete: ninguém no mundo te ama como eu te amo.",  // 29/10/2027
    "Você é minha vida.",  // 30/10/2027
    "Hoje vale um passeio no fim de tarde. 🌅",  // 31/10/2027
    "Você é única no mundo.",  // 01/11/2027
    "Amo seu coração gigante.",  // 02/11/2027
    "Você me faz acreditar em \"pra sempre\".",  // 03/11/2027
    "Seus beijos são viciantes.",  // 04/11/2027
    "Você é meu tesouro.",  // 05/11/2027
    "Hoje vale um elogio público. Me cobra. 😄",  // 06/11/2027
    "Você é minha musa.",  // 07/11/2027
    "Amo você mais que ontem.",  // 08/11/2027
    "Você é minha melhor aventura.",  // 09/11/2027
    "Você é minha vontade de voltar pra casa.",  // 10/11/2027
    "Hoje vale você me contar um sonho seu.",  // 11/11/2027
    "Feliz mesversário! Hoje são 23 meses de nós dois. E eu ainda me apaixono por você todo dia. 💕",  // 12/11/2027
    "Você é o amor que eu esperei a vida inteira.",  // 13/11/2027
    "Amo a gente junto.",  // 14/11/2027
    "Você é meu equilíbrio.",  // 15/11/2027
    "Seu jeito me encanta todos os dias.",  // 16/11/2027
    "Hoje vale um carinho no cabelo até dormir.",  // 17/11/2027
    "Você é a pessoa que eu mais amo.",  // 18/11/2027
    "Amo a mulher que você está se tornando.",  // 19/11/2027
    "Você é minha prece atendida.",  // 20/11/2027
    "Hoje vale um \"eu te amo\" olhando nos olhos.",  // 21/11/2027
    "Você é o meu para sempre.",  // 22/11/2027
    "Amo saber que você é minha.",  // 23/11/2027
    "Você é meu presente mais bonito.",  // 24/11/2027
    "Já falei que você é linda hoje? Fica a dica: você é. 😍",  // 25/11/2027
    "Você é o centro do meu universo.",  // 26/11/2027
    "Amo quando a gente perde a noção do tempo conversando.",  // 27/11/2027
    "Você é a minha felicidade em forma de gente.",  // 28/11/2027
    "Hoje vale um piquenique, nem que seja no chão da sala. 🧺",  // 29/11/2027
    "Você é minha sorte.",  // 30/11/2027
    "Amo seu bom humor.",  // 01/12/2027
    "Você é a pessoa mais doce que eu conheço.",  // 02/12/2027
    "Hoje vale você escolher o que a gente vai comer. 🍔",  // 03/12/2027
    "Amo nossos planos.",  // 04/12/2027
    "Você é minha maior saudade e minha melhor companhia.",  // 05/12/2027
    "Hoje vale você dormir um pouquinho mais. 😴",  // 06/12/2027
    "Você é tudo que eu preciso.",  // 07/12/2027
    "Amo te ver sorrindo pra mim.",  // 08/12/2027
    "Você é o meu sim de todos os dias.",  // 09/12/2027
    "Hoje vale um abraço que dura uma música inteira. 🎶",  // 10/12/2027
    "Amanhã a gente faz 2 anos. 🥹 E eu te escolheria de novo em todos eles. Até amanhã, meu amor.",  // 11/12/2027
  ],

  // ---------- CERTIFICADO ----------
  certificado: {
    titulo: "de Namorada",
    requisitos: [
      "Abraços diários acima da média",
      "Ficar grudadinha sem soltar (nível carrapatinha)",
      "Fazer skin care no namorado",
      "Tirar 10 no TCC e no meu coração",
      "Aguentar minhas piadas ruins com um sorriso",
    ],
  },

  // ---------- RASPADINHA ----------
  raspadinha:
`Sem essa de "não era para ser".
Porque, porra, claro que é para ser.

Você é a mulher da minha vida.
É você. Sempre foi você.
E mais ninguém.

E eu não abriria mão disso,
não sem antes lutar muito. ❤`,
};
