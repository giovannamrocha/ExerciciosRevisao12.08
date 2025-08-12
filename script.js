// Exercício 1: Formatador de Data Atual
function formatarDataAtual() {
    const hoje = new Date();
    const dia = String(hoje.getDate()).padStart(2, '0');
    const mes = String(hoje.getMonth() + 1).padStart(2, '0'); // Meses começam do zero
    const ano = hoje.getFullYear();
    return `${dia}/${mes}/${ano}`;
}
console.log(formatarDataAtual()); // Exemplo: "12/08/2025"

//Exercício 2: Calculadora de Idade
function calcularIdade(data){
    const hoje = new Date(), nasc = new Date(data);
    let idade = hoje.getFullYear() - nasc.getFullYear();
    if (hoje < new Date(nasc.setFullYear(hoje.getFullYear()))) idade--;
    return idade;
}
console.log(calcularIdade('1995-05-20'));

// Exercício 3: Verificar se é Fim de Semana
function VerFimDeSemana(data){
    const dia = new Date(data).getDay();

    if (dia === 0 || dia === 6) { // 0 = Domingo, 6 = Sábado
        return true; // É fim de semana
    } else {
        return false; // Não é fim de semana
    }
}
console.log(VerFimDeSemana('2025-08-10')); // Exemplo: Domingo, deve retornar true

//Exercício 4: Sorteador de Número
function sortearNumero(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(sortearNumero(1, 100)); // Sorteia um número de 1 a 100

// Exercício 5: Calculadora de Desconto
function calcularDescontoPreco(preco, desconto) {
    const valorDesconto = (preco * desconto) / 100;
    return preco - valorDesconto;
}
console.log(calcularPrecoComDesconto(80, 15));

// Exercício 6: Calculadora de IMC (Índice de Massa Corporal
function calcularIMC(peso, altura){
    if (altura <= 0) {
        return ('A altura deve ser maior que zero.');
    } else {
        return (peso / (altura * altura)).toFixed(1); // Retorna o IMC com duas casas decimais
    }
}
console.log(calcularIMC(70, 1.75)); // Exemplo: Peso 70kg, Altura 1.75m

// Exercício 7: Limpador de CPF
function limparCPF(cpf){
    return cpf.replace(/\D/g, ''); // Remove todos os caracteres que não são dígitos
}
console.log(limparCPF("045.789.123-10")); // Exemplo: "04578912310"

// Exercício 8: Extrator de Domínio de E-mail
function extrairDominioEmail(email){
    return email.split('@')[1]; // Extrai o domínio do e-mail
}
console.log(extrairDominioEmail("aluno.sobrenome@email.com")); // Exemplo: "email.com"

// Exercício 9: Criador de "Slug" para URL
function criarSlug(titulo){
    return titulo.trim().toLowerCase().replace(/ /g, '-');;
}
console.log(criarSlug("  JavaScript Funções de String  ")); // Deve exibir "javascript-funções-de-string"

// Exercício 10: Inversor de Palavras
function inverterPalavra(palavra){
    return palavra.split('').reverse().join(''); // Inverte a palavra
}
console.log(inverterPalavra("SENAI")); // Exemplo: "IANES"