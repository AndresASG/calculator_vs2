document.addEventListener("DOMContentLoaded", () => {
    const boton = document.getElementById("btnCalcular");

    if (!boton) {
        console.error('No se encontró el botón con id "btnCalcular"');
        return;
    }

    boton.addEventListener('click', () => {
        const num1 = parseFloat(document.getElementById('num1').value);
        const num2 = parseFloat(document.getElementById('num2').value);
        const operacion = document.getElementById('operacion').value;
        const resultado = document.getElementById('resultado');

        function calcular(a, b, op) {
            switch (op) {
                case 'suma':
                case '+':
                    return a + b;
                case 'resta':
                case '-':
                    return a - b;
                case 'multiplicacion':
                case '*':
                    return a * b;
                case 'division':
                case '/':
                    return b === 0 ? 'Error: división por 0' : a / b;
                default:
                    // Si el select usa valores distintos, por seguridad devolvemos la suma
                    return "Error: operación no válida";
            }
        }

        const valor = calcular(num1, num2, operacion);
        resultado.textContent = `Resultado: ${valor}`;
        resultado.style.color = "#0078ff";
    });

});