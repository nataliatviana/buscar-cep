// elementos do DOM
const cepInput = document.getElementById('cep');
const buscarBtn = document.getElementById('buscarBtn');
const logradouroSpan = document.getElementById('logradouro');
const bairroSpan = document.getElementById('bairro');
const cidadeSpan = document.getElementById('cidade');
const ufSpan = document.getElementById('uf');
const msgEl = document.getElementById('msg');

// função para buscar CEP
function buscarCEP() {
  // limpa campos e mensagem
  logradouroSpan.textContent = '';
  bairroSpan.textContent = '';
  cidadeSpan.textContent = '';
  ufSpan.textContent = '';
  msgEl.textContent = '';

  const cep = cepInput.value.replace(/\D/g, '');

  // validação simples
  if (cep.length !== 8) {
    msgEl.textContent = 'CEP inválido. Digite 8 números.';
    return;
  }

  const xhttp = new XMLHttpRequest();
  xhttp.open('GET', `https://viacep.com.br/ws/${cep}/json/`, true);

  xhttp.onreadystatechange = function() {
    if (xhttp.readyState === 4) {
      if (xhttp.status === 200) {
        const data = JSON.parse(xhttp.responseText);

        if (data.erro) {
          msgEl.textContent = 'CEP não encontrado.';
        } else {
          logradouroSpan.textContent = data.logradouro;
          bairroSpan.textContent = data.bairro;
          cidadeSpan.textContent = data.localidade;
          ufSpan.textContent = data.uf;
        }
      } else {
        msgEl.textContent = 'Erro na requisição. Tente novamente.';
      }
    }
  };

  xhttp.onerror = function() {
    msgEl.textContent = 'Erro de rede. Preencha manualmente.';
  }

  xhttp.send();
}

// adiciona evento ao botão
buscarBtn.addEventListener('click', buscarCEP);
