const URL_PLANILHA = "https://script.google.com/macros/s/AKfycbzaLyogNeCG6W3laXUP92xUqvcsxwioffcZ9FWtfeVjPplpHgEYR-g6X99P1tYvqsqV/exec";

const modal = document.getElementById("modalAgendamento");
const btnCriar = document.getElementById("btnCriar");
const spanClose = document.querySelector(".close");
const formAgendamento = document.getElementById("formAgendamento");

// --- ABRIR E FECHAR MODAL ---
btnCriar.onclick = () => modal.style.display = "block";
spanClose.onclick = () => modal.style.display = "none";
window.onclick = (event) => { 
    if (event.target == modal) modal.style.display = "none"; 
};

// --- CAMPO DO ENTREVISTADOR ---
function checarResponsavel(valor) {
    const campoNome = document.getElementById("nomeEntrevistador");
    if (valor === "Entrevistador") {
        campoNome.style.display = "block";
        campoNome.required = true;
    } else {
        campoNome.style.display = "none";
        campoNome.required = false;
    }
}

// --- ENVIO PARA A PLANILHA ---
// --- ENVIO PARA A PLANILHA COM VALIDAÇÃO ---
formAgendamento.addEventListener("submit", function(e) {
    e.preventDefault();

    // Captura os elementos para validação e feedback
    const btnSalvar = document.getElementById("btnSalvar");
    const responsavelOriginal = document.getElementById("responsavel").value;
    const nomeEntrevistador = document.getElementById("nomeEntrevistador").value;

    // Verificação extra de segurança para o Responsável
    if (!responsavelOriginal) {
        alert("Por favor, selecione o Responsável pelo Agendamento.");
        return;
    }

    // Se escolheu 'Entrevistador', o nome dele passa a ser obrigatório
    if (responsavelOriginal === "Entrevistador" && !nomeEntrevistador) {
        alert("Por favor, digite o nome do Entrevistador.");
        return;
    }

    // Feedback visual de carregamento
    btnSalvar.innerText = "Enviando...";
    btnSalvar.disabled = true;

    // Monta o nome do responsável final
    let responsavelFinal = responsavelOriginal;
    if(responsavelOriginal === "Entrevistador") {
        responsavelFinal += ": " + nomeEntrevistador;
    }

    // Coleta os dados (O HTML com 'required' já garante que não fiquem vazios)
    const dados = {
        nome: document.getElementById("nome").value,
        apelido: document.getElementById("apelido").value,
        cpf: document.getElementById("cpf").value,
        motivo: document.getElementById("motivo").value,
        status: document.getElementById("status").value,
        endereco: document.getElementById("endereco").value,
        observacao: document.getElementById("observacao").value,
        responsavel: responsavelFinal
    };

    // Envio para o Google Sheets
    fetch(URL_PLANILHA, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
    })
    .then(() => {
        alert("Sucesso! Agendamento salvo na planilha.");
        formAgendamento.reset();
        modal.style.display = "none";
        document.getElementById("nomeEntrevistador").style.display = "none";
    })
    .catch(error => {
        console.error('Erro:', error);
        alert("Erro técnico ao salvar. Verifique sua conexão.");
    })
    .finally(() => {
        btnSalvar.innerText = "Salvar Agendamento";
        btnSalvar.disabled = false;
    });
});