function diferMaiorMenor() {
    let A = Number(prompt("Digite o valor de A:"));
    let B = Number(prompt("Digite o valor de B:"));

    let diferenca;

    if (A > B) {
        diferenca = A - B;
    } else {
        diferenca = B - A;
    }

    alert("Diferença: " + diferenca);
}

function apresValorPos() {
    let N = Number(prompt("Digite um número:"));

    if (N < 0) {
        N = N * (-1);
    }

    alert("Valor positivo: " + N);

}

function mediaAluno() {
    let N1 = Number(prompt("Nota 1:"));
    let N2 = Number(prompt("Nota 2:"));
    let N3 = Number(prompt("Nota 3:"));
    let N4 = Number(prompt("Nota 4:"));

    let MD = (N1 + N2 + N3 + N4) / 4;

    if (MD >= 5) {
        alert("Aprovado\nMédia: " + MD);
    } else {
        alert("Reprovado\nMédia: " + MD);
    }
}

function mediaExamAluno() {
    let N1 = Number(prompt("Nota 1:"));
    let N2 = Number(prompt("Nota 2:"));
    let N3 = Number(prompt("Nota 3:"));
    let N4 = Number(prompt("Nota 4:"));

    let MD1 = (N1 + N2 + N3 + N4) / 4;

    if (MD1 >= 7) {
        alert("Aprovado\nMédia: " + MD1);
    } else {

        let NE = Number(prompt("Digite a nota do exame:"));

        let MD2 = (MD1 + NE) / 2;

        if (MD2 >= 5) {
            alert("Aprovado em exame\nMédia: " + MD2);
        } else {
            alert("Reprovado\nMédia: " + MD2);
        }
    }

}

function equaSegGrau() {
    let A = Number(prompt("Coeficiente A:"));
    let B = Number(prompt("Coeficiente B:"));
    let C = Number(prompt("Coeficiente C:"));

    if (A == 0 || B == 0 || C == 0) {
        alert("A equação não é completa.");
    } else {

        let delta = (B ** 2) - (4 * A * C);

        if (delta < 0) {
            alert("Delta = " + delta + "\nNão há solução real.");
        }
        else if (delta == 0) {
            let x = -B / (2 * A);

            alert(
                "Delta = " + delta +
                "\nUma única raiz real: " + x
            );
        }
        else {
            let x1 = (-B + Math.sqrt(delta)) / (2 * A);
            let x2 = (-B - Math.sqrt(delta)) / (2 * A);

            alert(
                "Delta = " + delta +
                "\nX1 = " + x1 +
                "\nX2 = " + x2
            );
        }
    }
}

function divis23() {
    let A = Number(prompt("Digite A:"));
    let B = Number(prompt("Digite B:"));
    let C = Number(prompt("Digite C:"));
    let D = Number(prompt("Digite D:"));

    if (A % 2 == 0 && A % 3 == 0) alert(A);
    if (B % 2 == 0 && B % 3 == 0) alert(B);
    if (C % 2 == 0 && C % 3 == 0) alert(C);
    if (D % 2 == 0 && D % 3 == 0) alert(D);
}

function faixaPermit() {
    let valor = Number(prompt("Digite um valor:"));

    if (valor >= 1 && valor <= 9) {
        alert("O valor está na faixa permitida.");
    } else {
        alert("O valor está fora da faixa permitida.");
    }
}

function verifMaior3() {
    let valor = Number(prompt("Digite um valor:"));

    if (!(valor > 3)) {
        alert("Valor: " + valor);
    }
}

function saudaSexo() {
    let nome = prompt("Digite o nome:");
    let sexo = prompt("Digite o sexo (M/F):").toUpperCase();

    if (sexo == "M") {
        alert("Ilmo. Sr. " + nome);
    }
    else if (sexo == "F") {
        alert("Ilma. Sra. " + nome);
    }
    else {
        alert("Sexo informado inválido.");
    }
}

function verifMaiorIgual100() {
    let A = Number(prompt("Digite A:"));
    let B = Number(prompt("Digite B:"));
    let C = Number(prompt("Digite C:"));

    let soma = A + B + C;

    if (soma >= 100) {
        alert("Soma = " + soma);
    }
}

function verifMaior30() {
    let numero = Number(prompt("Digite um número:"));

    let resultado = numero * 2;

    if (resultado > 30) {
        alert("Resultado: " + resultado);
    }

}