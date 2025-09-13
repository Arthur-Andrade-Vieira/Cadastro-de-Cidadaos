const assert = require('assert');
const Citizen = require('../src/citizen.js');

const CitizenRepository = require('../src/citizenRepository.js');
const { validateCpf } = require('../src/cpfValidator.js');

const resetRepository = () => {
    CitizenRepository.citizens = [];
};

console.log('Iniciando testes para citizenRepository...');

try {
    resetRepository();
    const citizen = new Citizen('Teste Sucesso', '12345678901');
    CitizenRepository.add(citizen);
    assert.strictEqual(CitizenRepository.citizens.length, 1, 'TESTE 1 FALHOU: Cidadão não foi adicionado.');
    assert.strictEqual(CitizenRepository.citizens[0].fullName, 'Teste Sucesso', 'TESTE 1 FALHOU: Nome do cidadão incorreto.');
    console.log('Teste 1: Adicionar cidadão com sucesso - PASSOU');
} catch (e) {
    console.error(`Teste 1 FALHOU: ${e.message}`);
}

try {
    resetRepository();
    const citizen1 = new Citizen('Usuario Um', '11122233344');
    const citizen2 = new Citizen('Usuario Dois', '11122233344');
    CitizenRepository.add(citizen1);
    
    assert.throws(() => {
        CitizenRepository.add(citizen2);
    }, new Error("CPF já cadastrado."), 'TESTE 2 FALHOU: Não impediu CPF duplicado.');
    console.log('Teste 2: Impedir CPF duplicado - PASSOU');
} catch (e) {
    console.error(`Teste 2 FALHOU: ${e.message}`);
}

try {
    resetRepository();
    const citizen1 = new Citizen('Nome Exato Teste', '12345678900');
    const citizen2 = new Citizen('Nome Exato Teste', '98765432100');
    CitizenRepository.add(citizen1);

    assert.throws(() => {
        CitizenRepository.add(citizen2);
    }, new Error("Cidadão com este nome já está cadastrado."), 'TESTE 3 FALHOU: Não impediu nome duplicado.');
    console.log('Teste 3: Impedir nome duplicado - PASSOU');
} catch (e) {
    console.error(`Teste 3 FALHOU: ${e.message}`);
}

try {
    resetRepository();
    const citizen = new Citizen('Busca Por Nome', '55566677788');
    CitizenRepository.add(citizen);
    const result = CitizenRepository.findByName('Busca Por Nome');
    assert.strictEqual(result.length, 1, 'TESTE 4 FALHOU: Não encontrou o cidadão.');
    assert.strictEqual(result[0].cpf, '55566677788', 'TESTE 4 FALHOU: CPF do cidadão encontrado está incorreto.');
    console.log('Teste 4: Encontrar por nome exato - PASSOU');
} catch (e) {
    console.error(`Teste 4 FALHOU: ${e.message}`);
}

try {
    resetRepository();
    const result = CitizenRepository.findByName('Inexistente');
    assert.strictEqual(result.length, 0, 'TESTE 5 FALHOU: Deveria retornar um array vazio.');
    console.log('Teste 5: Buscar por nome inexistente - PASSOU');
} catch (e) {
    console.error(`Teste 5 FALHOU: ${e.message}`);
}

try {
    resetRepository();
    const citizen = new Citizen('Busca Por CPF', '99988877766');
    CitizenRepository.add(citizen);
    const result1 = CitizenRepository.findByCpf('999.888.777-66');
    const result2 = CitizenRepository.findByCpf('99988877766');
    assert.ok(result1, 'TESTE 6 FALHOU: Não encontrou por CPF com máscara.');
    assert.ok(result2, 'TESTE 6 FALHOU: Não encontrou por CPF sem máscara.');
    assert.strictEqual(result1.fullName, 'Busca Por CPF', 'TESTE 6 FALHOU: Nome do cidadão encontrado está incorreto.');
    console.log('Teste 6: Encontrar por CPF - PASSOU');
} catch (e) {
    console.error(`Teste 6 FALHOU: ${e.message}`);
}

try {
    resetRepository();
    const result = CitizenRepository.findByCpf('12345678999');
    assert.strictEqual(result, undefined, 'REPO 7 FALHOU: Deveria retornar undefined para CPF inexistente.');
    console.log('Teste 7: Buscar por CPF inexistente - PASSOU');
} catch (e) {
    console.error(`Teste 7 FALHOU: ${e.message}`);
}

try {
    const invalidCpf = '11111111111'; 
    const isValid = validateCpf(invalidCpf);
    assert.strictEqual(isValid, false, 'REPO 8 FALHOU: A validação não bloqueou um CPF inválido.');
    console.log('Teste 8: Validação de CPF inválido no cadastro - PASSOU');
} catch (e) {
    console.error(`Teste 8 FALHOU: ${e.message}`);
}

console.log('\nTodos os testes foram concluídos.');