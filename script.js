// Variáveis globais
let pontuacao = 0;
let questoesRestantes = 0;
let resultadoCorreto = 0;
let num1, num2;

let desafioAtual = 0;
let pontosJornada = 0;
let acertosJornada = 0;
let respostasJornada = []; // Array para armazenar as respostas da jornada

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    const musicaFundo = document.getElementById('musicaFundo');
    let musicaJornada = null; // Variável para controlar a música da jornada
    
    // Inicia a música quando clicar em INICIAR
    document.getElementById('btnIniciar').addEventListener('click', function() {
        musicaFundo.play();
        document.getElementById('telaInicial').style.display = 'none';
        document.getElementById('telaConfiguracao').style.display = 'flex';
    });

    // Botão da tela de configuração para tela do jogo
    document.getElementById('btnComecar').addEventListener('click', function() {
        const numQuestoes = document.getElementById('numQuestoesConfig').value;
        const nomeJogador = document.getElementById('nomeJogador').value;
        const idadeJogador = document.getElementById('idadeJogador').value;
        
        if (!numQuestoes || numQuestoes < 1) {
            alert('Por favor, insira um número válido de questões!');
            return;
        }
        
        if (!nomeJogador.trim()) {
            alert('Por favor, digite seu nome completo!');
            return;
        }

        if (!idadeJogador || idadeJogador < 1) {
            alert('Por favor, digite sua idade!');
            return;
        }
        
        // Salva o nome e idade do jogador e inicia o jogo
        localStorage.setItem('nomeJogador', nomeJogador.trim());
        localStorage.setItem('idadeJogador', idadeJogador.toString());
        questoesRestantes = parseInt(numQuestoes);
        
        document.getElementById('telaConfiguracao').style.display = 'none';
        document.getElementById('telaJogo').style.display = 'flex';
        
        iniciarJogo(parseInt(numQuestoes));
    });

    // Botão de instruções
    document.getElementById('btnInstrucoes').addEventListener('click', function() {
        window.location.href = 'instrucoes.html';
    });

    // Botão de revisão
    document.getElementById('btnRevisao').addEventListener('click', function() {
        window.location.href = 'revisao.html';
    });

    // Botão de calcular resposta
    document.getElementById('btnEntrar').addEventListener('click', verificarResposta);

    // Tecla Enter para calcular resposta
    document.getElementById('resposta').addEventListener('keypress', function(e) {
        if (e.key === 'Enter' || e.keyCode === 13) {
            e.preventDefault();
            verificarResposta();
        }
    });

    // Botão de voltar para tela inicial
    document.getElementById('btnVoltar').addEventListener('click', function() {
        window.location.reload();
    });

    // Quando começar a jornada, inicia a música fantasy
    document.getElementById('btnIniciarJornada').addEventListener('click', function() {
        // Para a música de fundo
        musicaFundo.pause();
        musicaFundo.currentTime = 0;
        
        // Inicia a música da jornada (fantasy)
        musicaJornada = new Audio('fantasy.mp3');
        musicaJornada.loop = true;
        musicaJornada.volume = 0.5; // Ajusta o volume para 50%
        musicaJornada.play();
        
        iniciarJornada();
    });

    // Para a música apenas quando finalizar e voltar ao início
    document.querySelector('button[onclick="finalizarECompartilhar()"]').removeEventListener('click', function() {
        musicaFundo.pause();
        musicaFundo.currentTime = 0;
    });
});

// Função para iniciar o jogo
function iniciarJogo(numQuestoes) {
    pontuacao = 0;
    questoesRestantes = numQuestoes;
    document.getElementById('pontos').textContent = '0';
    gerarQuestao();
}

// Função para gerar nova questão
function gerarQuestao() {
    document.getElementById('resposta').value = '';
    document.getElementById('mensagem').textContent = '';
    
    num1 = Math.floor(Math.random() * 10) + 1;
    num2 = Math.floor(Math.random() * 10) + 1;
    resultadoCorreto = num1 * num2;
    
    document.getElementById('questao').textContent = `${num1} x ${num2} = ?`;
    document.getElementById('resposta').focus();
    adicionarBotaoSeguir();
}

// Função para verificar resposta
function verificarResposta() {
    const respostaUsuario = parseInt(document.getElementById('resposta').value);
    const mensagemElement = document.getElementById('mensagem');
    
    if (isNaN(respostaUsuario)) {
        alert('Por favor, insira um número!');
        return;
    }

    if (respostaUsuario === resultadoCorreto) {
        pontuacao += 10;
        mensagemElement.textContent = 'Ótimo! Você está indo bem!';
        mensagemElement.style.color = '#00ff00';
    } else {
        mensagemElement.textContent = `Que pena, a resposta correta era: ${num1} x ${num2} = ${resultadoCorreto}`;
        mensagemElement.style.color = '#ff0000';
    }

    document.getElementById('pontos').textContent = pontuacao;
    questoesRestantes--;

    if (questoesRestantes > 0) {
        setTimeout(gerarQuestao, 2000);
    } else {
        setTimeout(finalizarJogo, 2000);
    }
}

// Função para finalizar o jogo
function finalizarJogo() {
    const nomeJogador = localStorage.getItem('nomeJogador');
    const idadeJogador = localStorage.getItem('idadeJogador');
    const totalQuestoes = parseInt(document.getElementById('numQuestoesConfig').value);
    const percentualAcertos = (pontuacao / (totalQuestoes * 10)) * 100;
    const acertos = Math.floor(pontuacao / 10);
    let mensagem = '';

    // Enviar dados da tabuada para o Netlify Forms
    const dadosTabuada = {
        'form-name': 'resultados-jogo',
        'tipo': 'tabuada',
        'nome': nomeJogador,
        'idade': idadeJogador,
        'totalQuestoes': totalQuestoes,
        'acertos': acertos,
        'pontuacao': pontuacao,
        'percentualAcertos': percentualAcertos.toFixed(2),
        'data': new Date().toISOString()
    };
    
    enviarDadosNetlify(dadosTabuada);

    if (percentualAcertos >= 70) {
        mensagem = `
            <div class="share-button">
                <button id="btnCompartilhar" onclick="compartilharResultado()">Compartilhar</button>
            </div>
            <h2>GAME OVER</h2>
            <p>Parabéns ${nomeJogador}!</p>
            <p>Você alcançou ${percentualAcertos.toFixed(2)}% de acertos.</p>
            <p>Continue assim, você está no caminho certo!</p>
            <p>Sua pontuação foi: ${pontuacao} pontos</p>
            <p>Total de questões respondidas: ${totalQuestoes}</p>
        `;
    } else {
        mensagem = `
            <div class="share-button">
                <button id="btnCompartilhar" onclick="compartilharResultado()">Compartilhar</button>
            </div>
            <h2>GAME OVER</h2>
            <p>${nomeJogador}, você precisa praticar mais!</p>
            <p>Você alcançou ${percentualAcertos.toFixed(2)}% de acertos.</p>
            <p>Não desista, continue tentando!</p>
            <p>Sua pontuação foi: ${pontuacao} pontos</p>
            <p>Total de questões respondidas: ${totalQuestoes}</p>
        `;
    }

    document.getElementById('telaJogo').style.display = 'none';
    document.getElementById('telaFinal').style.display = 'flex';
    document.getElementById('resultadoFinal').innerHTML = mensagem;

    // Mostra ou esconde o botão "Agora comece a jornada" baseado no percentual
    const btnIniciarJornada = document.getElementById('btnIniciarJornada');
    if (percentualAcertos >= 70) {
        btnIniciarJornada.style.display = 'block';
    } else {
        btnIniciarJornada.style.display = 'none';
    }
}

function compartilharResultado() {
    const nomeJogador = localStorage.getItem('nomeJogador');
    const totalQuestoes = parseInt(document.getElementById('numQuestoesConfig').value);
    const percentualAcertos = (pontuacao / (totalQuestoes * 10)) * 100;
    
    // Cria o texto para compartilhamento
    const textoCompartilhamento = 
        `🎮 Resultado do Jogo da Tabuada!\n\n` +
        `👤 ${nomeJogador}\n` +
        `✨ Acertos: ${percentualAcertos.toFixed(2)}%\n` +
        `🎯 Pontuação: ${pontuacao} pontos\n\n` +
        `${percentualAcertos >= 70 ? '🌟 Parabéns! Continue assim!' : '💪 Continue praticando, você consegue!'}\n\n` +
        `🎲 Jogue também: ${window.location.href}`;

    // Tenta compartilhar usando a API nativa
    if (navigator.share) {
        navigator.share({
            title: 'Resultado do Jogo da Tabuada',
            text: textoCompartilhamento
        }).catch(error => {
            compartilharViaWhatsApp(textoCompartilhamento);
        });
    } else {
        // Se a API não estiver disponível, usa o WhatsApp
        compartilharViaWhatsApp(textoCompartilhamento);
    }
}

function compartilharViaWhatsApp(texto) {
    const textoEncoded = encodeURIComponent(texto);
    const urlWhatsApp = `https://wa.me/?text=${textoEncoded}`;
    window.open(urlWhatsApp, '_blank');
}

// Adicione isto junto com seus outros event listeners
document.getElementById('btnApresentacao').addEventListener('click', function() {
    document.getElementById('telaInicial').style.display = 'none';
    document.getElementById('telaApresentacao').style.display = 'flex';
});

document.getElementById('btnVoltarApresentacao').addEventListener('click', function() {
    document.getElementById('telaApresentacao').style.display = 'none';
    document.getElementById('telaInicial').style.display = 'flex';
});

function mostrarTelaFinal() {
    const percentual = calcularPercentualAcertos();
    const nomeJogador = document.getElementById('nomeJogador').value;
    
    document.getElementById('telaJogo').style.display = 'none';
    document.getElementById('telaFinal').style.display = 'block';
    document.getElementById('nomeJogadorFinal').textContent = nomeJogador;
    document.getElementById('percentualAcertos').textContent = percentual.toFixed(2);
    document.getElementById('pontuacaoFinal').textContent = pontuacao;
    document.getElementById('totalQuestoes').textContent = totalQuestoes;

    // Mostra ou esconde o botão "Agora comece a jornada" baseado no percentual
    const btnIniciarJornada = document.getElementById('btnIniciarJornada');
    if (percentual >= 50) {
        btnIniciarJornada.style.display = 'block';
    } else {
        btnIniciarJornada.style.display = 'none';
    }
}

function calcularPercentualAcertos() {
    return (pontuacao / (totalQuestoes * 10)) * 100;
}

// Função para iniciar a jornada
function iniciarJornada() {
    document.getElementById('telaFinal').style.display = 'none';
    
    // Pega o nome do jogador salvo
    const nomeJogador = localStorage.getItem('nomeJogador');
    document.getElementById('nomeJogadorHistoria').textContent = nomeJogador;
    
    // Mostra a tela da história
    document.getElementById('telaHistoria').style.display = 'block';
}

function iniciarDesafiosJornada() {
    // Esconde a tela da história
    document.getElementById('telaHistoria').style.display = 'none';
    
    // Inicia as variáveis
    desafioAtual = 0;
    pontosJornada = 0;
    acertosJornada = 0;
    
    // A música fantasy continua tocando
    // Mostra a narrativa do primeiro capítulo
    mostrarNarrativaCapitulo();
}

function mostrarNarrativaCapitulo() {
    const desafio = jornadaData.desafios[desafioAtual];
    
    // Esconde outras telas
    document.getElementById('telaJornada').style.display = 'none';
    
    // Mostra a tela de narrativa do capítulo
    const telaNarrativa = document.getElementById('telaNarrativaCapitulo');
    telaNarrativa.style.display = 'block';
    
    // Atualiza o conteúdo
    document.getElementById('tituloCapitulo').textContent = desafio.titulo;
    document.getElementById('textoCapitulo').textContent = desafio.narrativa;

    // Gerencia a imagem do capítulo
    const imagemCapitulo = document.getElementById('imagemCapitulo');
    if (desafio.titulo === "A Floresta das Sombras") {
        imagemCapitulo.src = "images/arvore.png";
        imagemCapitulo.style.display = "block";
    } else if (desafio.titulo === "A Ponte do Troll") {
        imagemCapitulo.src = "images/troll.png";
        imagemCapitulo.style.display = "block";
    } else if (desafio.titulo === "O Deserto do Esquecimento") {
        imagemCapitulo.src = "images/esfinge.png";
        imagemCapitulo.style.display = "block";
    } else if (desafio.titulo === "A Caverna dos Anciãos") {
        imagemCapitulo.src = "images/caverna.png";
        imagemCapitulo.style.display = "block";
    } else if (desafio.titulo === "O Vulcão do Fogo Eterno") {
        imagemCapitulo.src = "images/vulcao.png";
        imagemCapitulo.style.display = "block";
    } else if (desafio.titulo === "O Castelo das Sombras") {
        imagemCapitulo.src = "images/castelo.png";
        imagemCapitulo.style.display = "block";
    } else if (desafio.titulo === "O Salão do Dragão") {
        imagemCapitulo.src = "images/salao.png";
        imagemCapitulo.style.display = "block";
    } else if (desafio.titulo === "O Dragão Sombrio") {
        imagemCapitulo.src = "images/sombrio.png";
        imagemCapitulo.style.display = "block";
    } else if (desafio.titulo === "A Libertação da Princesa") {
        imagemCapitulo.src = "images/corrente.png";
        imagemCapitulo.style.display = "block";
    } else if (desafio.titulo === "O Portal da Vitória") {
        imagemCapitulo.src = "images/final.png";
        imagemCapitulo.style.display = "block";
    } else {
        imagemCapitulo.style.display = "none";
    }
}

function mostrarDesafio() {
    // Esconde a narrativa
    document.getElementById('telaNarrativaCapitulo').style.display = 'none';
    
    // Mostra o desafio
    document.getElementById('telaJornada').style.display = 'block';
    const desafio = jornadaData.desafios[desafioAtual];
    
    document.getElementById('pergunta').textContent = desafio.pergunta;
    
    const botoes = document.querySelectorAll('.opcao');
    botoes.forEach((botao, index) => {
        botao.textContent = desafio.opcoes[index];
        botao.onclick = () => verificarRespostaJornada(botao.getAttribute('data-opcao'));
    });

    document.getElementById('questaoAtual').textContent = desafioAtual + 1;
    document.getElementById('pontosJornada').textContent = pontosJornada;
}

function verificarRespostaJornada(resposta) {
    const desafio = jornadaData.desafios[desafioAtual];
    const feedback = document.getElementById('feedback');
    
    // Armazena a resposta do jogador
    respostasJornada.push({
        capitulo: desafio.titulo,
        pergunta: desafio.pergunta,
        respostaJogador: resposta,
        respostaCorreta: desafio.resposta,
        acertou: resposta === desafio.resposta
    });
    
    if (resposta === desafio.resposta) {
        pontosJornada += 100;
        acertosJornada++;
        feedback.textContent = "Correto! " + desafio.feedback;
        feedback.style.color = '#00ff00';
    } else {
        feedback.textContent = "Incorreto. A resposta certa era: " + 
                             desafio.opcoes[desafio.resposta.charCodeAt(0) - 65];
        feedback.style.color = '#ff0000';
    }

    // Adiciona o botão Seguir após mostrar o feedback
    const btnSeguir = document.createElement('button');
    btnSeguir.textContent = 'Seguir';
    btnSeguir.className = 'btn-seguir';
    btnSeguir.onclick = () => {
        if (desafioAtual < jornadaData.desafios.length - 1) {
            desafioAtual++;
            mostrarNarrativaCapitulo();
            feedback.textContent = '';
            // Remove o botão após clicar
            btnSeguir.remove();
        } else {
            finalizarJornada();
        }
    };
    
    document.getElementById('telaJornada').appendChild(btnSeguir);
}

async function enviarDadosNetlify(dados) {
    try {
        // Converte todos os valores para string e remove caracteres especiais do nome
        const formData = new FormData();
        for (const [key, value] of Object.entries(dados)) {
            if (key === 'nome') {
                formData.append(key, String(value).trim());
            } else {
                formData.append(key, String(value));
            }
        }

        const response = await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(formData)
        });

        if (!response.ok) {
            throw new Error(`Erro no envio: ${response.status}`);
        }

        console.log('Dados enviados com sucesso:', dados);
    } catch (error) {
        console.error('Erro ao enviar dados:', error);
    }
}

function finalizarJornada() {
    const percentualAcertos = (acertosJornada / 10) * 100;
    const nomeJogador = localStorage.getItem('nomeJogador');
    const idadeJogador = localStorage.getItem('idadeJogador');

    // Enviar dados detalhados da jornada para o Netlify Forms
    const dadosJornada = {
        'form-name': 'resultados-jogo',
        'tipo': 'jornada',
        'nome': nomeJogador,
        'idade': idadeJogador,
        'totalQuestoes': 10,
        'acertos': acertosJornada,
        'pontuacao': pontosJornada,
        'percentualAcertos': percentualAcertos.toFixed(2),
        'data': new Date().toISOString(),
        'detalhes': JSON.stringify(respostasJornada)
    };
    
    enviarDadosNetlify(dadosJornada);

    document.getElementById('telaJornada').style.display = 'none';
    document.getElementById('telaFinalJornada').style.display = 'block';
    
    document.getElementById('nomeJogadorJornada').textContent = nomeJogador;
    document.getElementById('pontuacaoFinalJornada').textContent = pontosJornada;
    document.getElementById('acertosJornada').textContent = acertosJornada;
    
    const mensagemFinal = document.getElementById('mensagemFinal');
    if (percentualAcertos >= 70) {
        mensagemFinal.textContent = "Parabéns! Você salvou a princesa Elara e se tornou um(a) herói/heroína lendário(a)!";
    } else {
        mensagemFinal.textContent = "Infelizmente você não conseguiu completar sua missão. Tente novamente! A princesa está a sua espera!";
    }
}

// Modifica a função finalizarECompartilhar para não interromper a música
function finalizarECompartilhar() {
    desafioAtual = 0;
    pontosJornada = 0;
    acertosJornada = 0;
    
    document.getElementById('telaFinalJornada').style.display = 'none';
    document.getElementById('telaInicial').style.display = 'flex';
}

function compartilharWhatsApp() {
    const texto = `🎮 Completei a Jornada do Guerreiro Matemático!\n` +
                 `🏆 Pontuação: ${pontosJornada}\n` +
                 `✨ Acertos: ${acertosJornada}/10\n` +
                 `Venha você também nessa aventura!\n\n` +
                 `🔗 Jogue aqui: https://jornada-guerreiro-matematico.netlify.app`;
    
    window.open(`https://wa.me/?text=${encodeURIComponent(texto)}`, '_blank');
}

function compartilharEmail() {
    const assunto = "Resultado da Jornada do Guerreiro Matemático";
    const corpo = `Completei a Jornada do Guerreiro Matemático!\n` +
                 `Pontuação: ${pontosJornada}\n` +
                 `Acertos: ${acertosJornada}/10\n` +
                 `Venha você também nessa aventura!\n\n` +
                 `Jogue aqui: https://jornada-guerreiro-matematico.netlify.app`;
    
    window.location.href = `mailto:?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
}

// Função para criar o botão Seguir em cada questão
function adicionarBotaoSeguir() {
    const btnSeguir = document.createElement('button');
    btnSeguir.className = 'btn-seguir';
    btnSeguir.textContent = 'Seguir';
    btnSeguir.onclick = proximaQuestao; // Função que já deve existir para avançar
    document.querySelector('.tela-questao').appendChild(btnSeguir);
}

// Chamar esta função sempre que uma nova questão for carregada
function carregarQuestao() {
    // ... código existente de carregamento da questão ...
    adicionarBotaoSeguir();
}