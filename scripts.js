document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('cadastroForm');
    const cepInput = document.getElementById('cep');
    const fields = ['nome', 'email', 'cep', 'rua', 'numero', 'complemento', 'bairro', 'cidade', 'estado'];

   
    fields.forEach(field => {
        const value = localStorage.getItem(field);
        if (value) {
            document.getElementById(field).value = value;
        }
    });

    fields.forEach(field => {
        document.getElementById(field).addEventListener('input', () => {
            localStorage.setItem(field, document.getElementById(field).value);
        });
    });

 
    cepInput.addEventListener('blur', () => {
        const cep = cepInput.value.replace(/\D/g, '');
        if (cep.length === 8) {
            fetch(`https://viacep.com.br/ws/${cep}/json/`)
                .then(response => response.json())
                .then(data => {
                    if (!data.erro) {
                   
                        if (!document.getElementById('rua').value) {
                            document.getElementById('rua').value = data.logradouro;
                            localStorage.setItem('rua', data.logradouro);
                        }
                        if (!document.getElementById('bairro').value) {
                            document.getElementById('bairro').value = data.bairro;
                            localStorage.setItem('bairro', data.bairro);
                        }
                        document.getElementById('cidade').value = data.localidade;
                        document.getElementById('estado').value = data.uf;
                 
                        localStorage.setItem('cidade', data.localidade);
                        localStorage.setItem('estado', data.uf);
                    } else {
                        alert('CEP não encontrado.');
                    }
                })
                .catch(error => console.error('Erro ao buscar CEP:', error));
        }
    });


    form.addEventListener('submit', (e) => {
        e.preventDefault();
        console.log('Dados cadastrados:', Object.fromEntries(fields.map(field => [field, document.getElementById(field).value])));
        alert('Cadastro realizado!');
    });
});