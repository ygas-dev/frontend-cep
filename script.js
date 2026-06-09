document.getElementById('btnBuscar').addEventListener('click', async () => {
    const cep = document.getElementById('cepInput').value;
    const resultadoDiv = document.getElementById('resultado');
    
    // Limpa resultados anteriores
    resultadoDiv.innerHTML = '';
    resultadoDiv.classList.add('hidden');

    if (cep.length !== 8) {
        resultadoDiv.innerHTML = `<p class="error">Por favor, digite um CEP com 8 dígitos.</p>`;
        resultadoDiv.classList.remove('hidden');
        return;
    }

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        
        if (!response.ok) {
            throw new Error('CEP não encontrado ou erro no servidor');
        }

        const dados = await response.json();

        // Monta o HTML para exibir na tela de forma amigável
        resultadoDiv.innerHTML = `
            <h3>Endereço Encontrado:</h3>
            <p><strong>Logradouro:</strong> ${dados.logradouro || 'N/A'}</p>
            <p><strong>Bairro:</strong> ${dados.bairro || 'N/A'}</p>
            <p><strong>Cidade:</strong> ${dados.localidade || 'N/A'} - ${dados.uf || ''}</p>
        `;
        resultadoDiv.classList.remove('hidden');

    } catch (error) {
        resultadoDiv.innerHTML = `<p class="error">Erro ao buscar o CEP. Certifique-se de que sua API está rodando!</p>`;
        resultadoDiv.classList.remove('hidden');
    }
});