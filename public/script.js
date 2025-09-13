document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');
    const searchForm = document.getElementById('searchForm');
    const resultDiv = document.getElementById('result');
    const resultContent = document.getElementById('result-content');
    const cpfInput = document.getElementById('cpf');

    const applyCpfMask = (event) => {
        let value = event.target.value;
        value = value.replace(/\D/g, "");
        value = value.replace(/(\d{3})(\d)/, "$1.$2");
        value = value.replace(/(\d{3})(\d)/, "$1.$2");
        value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
        event.target.value = value;
    };

    cpfInput.addEventListener('input', applyCpfMask);

    const showResult = (data, isError = false) => {
        if (isError) {
            resultContent.textContent = data.message;
        } else {
            resultContent.textContent = JSON.stringify(data, null, 2);
        }
        resultDiv.style.display = 'block';
    };

    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fullName = document.getElementById('fullName').value;
        const cpf = cpfInput.value;

        try {
            const response = await fetch('/citizens', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fullName, cpf })
            });

            const data = await response.json();
            showResult(data, !response.ok); 

            if (response.ok) {
                registerForm.reset();
            }
        } catch (error) {
            showResult({ message: 'Erro ao conectar com o servidor.' }, true);
        }
    });

    searchForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const searchTerm = document.getElementById('searchTerm').value;

        try {
            const response = await fetch(`/citizens/search?q=${encodeURIComponent(searchTerm)}`);
            const data = await response.json();

            if (response.ok) {
                showResult(data, false); 
            } else {
                showResult(data, true); 
            }

        } catch (error) {
            showResult({ message: 'Erro ao conectar com o servidor.' }, true);
        }
    });
});