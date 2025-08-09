const jornadaData = {
    desafios: [
        {
            titulo: "A Floresta das Sombras",
            narrativa: "A trilha que leva à fortaleza começa na Floresta das Sombras, um lugar onde as árvores são tão altas e densas que a luz do sol mal consegue atravessar. O vento carrega sussurros indecifráveis, como se a floresta estivesse viva, observando cada um de seus movimentos. Enquanto caminha com cautela, você avista uma árvore colossal no meio da trilha. Suas folhas brilham com um tom azul etéreo, e, para sua surpresa, sua casca forma um rosto ancestral. Os olhos iluminados da árvore se voltam para você, e uma voz grave ressoa pelo ar: 'Viajante, somente aqueles que compreendem os padrões que regem o mundo podem avançar. Responda corretamente ou ficará perdido nesta floresta para sempre'.",
            pergunta: "A árvore ancestral pergunta: 'Observe esta sequência: 3, 6, 9, 12, ___. Qual é o próximo número?'",
            opcoes: ["14", "15", "16", "18"],
            resposta: "B",
            feedback: "Se acertar, a árvore lhe dá um amuleto mágico."
        },
        {
            titulo: "A Ponte do Troll",
            narrativa: "Após atravessar a floresta, você se depara com uma ponte de pedra antiga erguida sobre um rio caudaloso. A água reflete um céu roxo e sombrio, mas ao tentar atravessar, um rugido profundo faz o chão tremer.\n\nUm troll gigantesco emerge debaixo da ponte, seus olhos brilhando em fúria. Ele empunha um grande porrete e bloqueia seu caminho com um sorriso malicioso.\n\n'Ninguém passa sem me provar sua inteligência! Responda ao meu desafio, ou será lançado nas águas geladas do esquecimento!'",
            pergunta: "O troll grita: 'Para atravessar, diga-me: Se eu tenho 4 sacos e cada saco contém 7 pedras mágicas, quantas pedras eu tenho no total?'",
            opcoes: ["21", "24", "28", "30"],
            resposta: "C",
            feedback: "Se acertar, o troll permite que você passe e lhe dá uma poção de energia."
        },
        {
            titulo: "O Deserto do Esquecimento",
            narrativa: "Após vencer o troll, você segue seu caminho até que a paisagem ao redor se transforma em um vasto deserto dourado. O sol escaldante torna cada passo mais difícil, e a areia parece arrastar suas forças para longe.\n\nNo topo de uma grande duna, uma esfinge imponente o observa atentamente. Sua voz ecoa no vento quente:\n\n'Os tolos se perdem neste deserto para sempre. Somente aquele que conhece os mistérios do tempo poderá continuar sua jornada.'",
            pergunta: "A esfinge propõe: 'Se agora são 3 horas, que horas serão daqui a 7 horas'",
            opcoes: ["10h da noite", "9h da noite", "8h da noite", "11h da manhã"],
            resposta: "A",
            feedback: "A esfinge revela um atalho secreto para a próxima fase."
        },
        {
            titulo: "A Caverna dos Anciãos",
            narrativa: "Após atravessar o deserto, você encontra a entrada de uma caverna escura. O ar gelado contrasta com o calor do deserto. Você se aventura no interior e se depara com três portas misteriosas, cada uma com símbolos brilhantes.\n\nUma voz ancestral ecoa pelo local:\n\n'Escolha a porta certa para continuar sua jornada. Somente aqueles que percebem o que realmente importa poderão sair.'",
            pergunta: "A voz ancestral diz: 'Duas portas mentem, uma diz a verdade. A porta 1 diz: ‘A porta 2 leva à morte.’ A porta 2 diz: ‘Eu levo à salvação.’ A porta 3 diz: ‘A porta 2 está mentindo.’ Qual é a porta segura?'",
            opcoes: ["Portal 1", "Porta 2", "Portal 3", "Nenhuma"],
            resposta: "C",
            feedback: "A porta correta se abre e um mapa mágico aparece em suas mãos."
        },
        {
            titulo: "O Vulcão do Fogo Eterno",
            narrativa: "O solo começa a tremer e um vulcão colossal surge no horizonte. Lava incandescente escorre por suas laterais, e uma ponte estreita leva até o outro lado.\n\nNo meio da ponte, uma inscrição mágica brilha na pedra:\n\n'Somente aquele que resolver o enigma poderá atravessar sem ser consumido pelo fogo.'",
            pergunta: "Inscrição Mágica: 'Multiplique o número de lados de um hexágono por 3 e depois subtraia 6. Qual é o resultado?'",
            opcoes: ["18", "16", "12", "14"],
            resposta: "C",
            feedback: "A lava se solidifica temporariamente, permitindo que você passe."
        },
        {
            titulo: "O Castelo das Sombras",
            narrativa: "Finalmente, você chega à Fortaleza Sombria, um castelo de torres altas coberto por névoas místicas. No portão principal, uma barreira mágica impede sua entrada.\n\nUm mago encapuzado aparece e fala:\n\n'Nenhuma força pode romper essa barreira, exceto o poder da lógica. Responda corretamente ou ficará preso para sempre.'",
            pergunta: "O Mago pergunta: 'Todos os cavaleiros são bravos. Alguns bravos são magos. Logo, podemos afirmar que:'",
            opcoes: ["Todos os magos são cavaleiros", "Alguns cavaleiros são magos", "Todos os bravos são magos", "Nenhuma das alternativas está correta"],
            resposta: "B",
            feedback: "A barreira se dissipa e você entra no castelo."
        },
        {
            titulo: "O Salão do Dragão",
            narrativa: "Dentro do castelo, há um pedestal de pedra com duas chaves brilhantes: uma dourada e uma prateada. Uma voz sussurra pelo salão:\n\n'Apenas uma destas chaves abrirá a porta para a princesa. Escolha sabiamente.'",
            pergunta: "A voz diz: 'Uma das chaves abre a porta, mas as chaves são idênticas exceto pela cor. Se você pegar uma ao acaso, qual a chance de acertar?'",
            opcoes: ["25%", "50%", "75%", "100%"],
            resposta: "B",
            feedback: "A chave dourada brilha e abre a porta."
        },
        {
            titulo: "O Dragão Sombrio",
            narrativa: "No topo da torre, o Dragão Sombrio Zathor aguarda. Seus olhos brilham como brasas e seu rugido estremece o castelo.\n\n'Você chegou longe, guerreiro, mas esta é sua última chance. Responda ao meu enigma ou será destruído!'",
            pergunta: "Veja a sequência: 2, 4, 8, 16, ___. Complete.",
            opcoes: ["32", "24", "30", "36"],
            resposta: "A",
            feedback: "Sua espada brilha com um poder supremo."
        },
        {
            titulo: "A Libertação da Princesa",
            narrativa: "A princesa Elara está presa por correntes mágicas. Apenas um feitiço pode quebrá-las.\n\n'Somente aquele que compreende os mistérios do tempo pode libertá-la.'",
            pergunta: "Se cada feitiço leva 12 minutos para ser lançado e são necessários 5 feitiços para libertar a princesa, quanto tempo levará?",
            opcoes: ["50 minutos", "60 minutos", "45 minutos", "72 minutos"],
            resposta: "B",
            feedback: "As correntes se partem e a princesa está livre."
        },
        {
            titulo: "O Portal da Vitória",
            narrativa: "Para escapar, você precisa ativar um portal mágico.",
            pergunta: "Para ativar o portal, resolva: se 3x + 2 = 17, qual o valor de x?",
            opcoes: ["5", "4", "6", "5"],
            resposta: "D",
            feedback: "O portal se ativa e vocês escapam juntos! 🚀"
        }
        // ... outros desafios aqui
    ]
}; 