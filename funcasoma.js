function soma (a,b){
    return a + b;
}
function multiplicacao (a,b){
    return a * b
}
function subtracao (a,b){
    return a - b
}
function divisao (a,b){
    return a / b
}
do{
var opcao = prompt("Qual a operação: 1. Soma\n2. Subtração\n3. Multiplicação\n4. Divisão")
var a = parseInt(prompt("Valor 1"))
var b = parseInt(prompt("Valor 2"))
switch(opcao){
    case '+':
        alert(soma(a,b));break;
        case '-':
            alert(subtracao(a,b));break;
            case '*':
                alert(multiplicacao(a,b));break;
                case '/':
                    alert(divisao(a,b).toFixed(2));break
                    default:
                        alert("Opção Invalida")

}
}while(opcao!='0')