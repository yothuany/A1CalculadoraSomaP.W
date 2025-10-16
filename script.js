function calcularSoma() {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;

    num1 = parseFloat(num1);
    num2 = parseFloat(num2);

    if (isNaN(num1) || isNaN(num2)) {
        alert("Por favor, insira valores nos dois campos!");
    } else {
        let soma = num1 + num2;
        alert("O resultado da soma é: " + soma);
    }
}
