function tempFahr() {
	let celsius = Number(prompt("Digite a temperatura em Celsius (°C):"));

        let fahrenheit = (9 * celsius + 160) / 5;

        alert("Temperatura em Fahrenheit: " + fahrenheit + "°F");
}

function tempCels() {
        let fahrenheit = Number(prompt("Digite a temperatura em Fahrenheit:"));

        let celsius = ((fahrenheit - 32) * 5) / 9;

        alert("Temperatura em Celsius: " + celsius + "°C");
}

function volOleo() {
        let raio = Number(prompt("Digite o raio:"));
        let altura = Number(prompt("Digite a altura:"));

        let volume = 3.14159 * (raio ** 2) * altura;

        alert("Volume da Lata de Óleo = " + volume);
}

function litrosComb() {
        let tempo = Number(prompt("Tempo gasto (h):"));
        let velocidade = Number(prompt("Velocidade média (km/h):"));

        let distancia = tempo * velocidade;
        let litros = distancia / 12;

        alert(
            "Tempo: " + tempo + " h\n" +
            "Velocidade Média: " + velocidade + " km/h\n" +
            "Distância: " + distancia + " km\n" +
            "Litros do Combustível Utilizados = " + litros + " L"
        );
}

function valorBemAtraso() {
        let valor = Number(prompt("Valor da prestação:"));
        let taxa = Number(prompt("Taxa de juros (%):"));
        let tempo = Number(prompt("Tempo de atraso:"));

        let prestacao = valor + (valor * (taxa / 100) * tempo);

        alert("Valor da prestação: R$ " + prestacao);
}

function trocaValAB() {
        let A = Number(prompt("Digite o valor A:"));
        let B = Number(prompt("Digite o valor B:"));

        let temp = A;
        A = B;
        B = temp;

        alert("Valor de A = " + A +
            "\nValor de B = " + B);
}

function quatroVal() {
        let A = Number(prompt("Digite o 1º valor:"));
        let B = Number(prompt("Digite o 2º valor:"));
        let C = Number(prompt("Digite o 3º valor:"));
        let D = Number(prompt("Digite o 4º valor:"));

        let resultado =
            "A + B = " + (A + B) + "\n" +
            "A + C = " + (A + C) + "\n" +
            "A + D = " + (A + D) + "\n" +
            "B + C = " + (B + C) + "\n" +
            "B + D = " + (B + D) + "\n" +
            "C + D = " + (C + D) + "\n\n" +

            "A × B = " + (A * B) + "\n" +
            "A × C = " + (A * C) + "\n" +
            "A × D = " + (A * D) + "\n" +
            "B × C = " + (B * C) + "\n" +
            "B × D = " + (B * D) + "\n" +
            "C × D = " + (C * D);

        alert(resultado);
}

function volCxRetang() {
        let comprimento = Number(prompt("Comprimento:"));
        let largura = Number(prompt("Largura:"));
        let altura = Number(prompt("Altura:"));

        let volume = comprimento * largura * altura;

        alert("Volume da caixa = " + volume);
}

function valElevQuad() {
        let numero = Number(prompt("Digite um número inteiro:"));

        let quadrado = numero ** 2;

        alert("Quadrado do número = " + quadrado);
}

function quadDiferAB() {
        let A = Number(prompt("Digite o valor A:"));
        let B = Number(prompt("Digite o valor B:"));

        let resultado = (A - B) ** 2;

        alert("Quadrado da diferença = " + resultado);
}