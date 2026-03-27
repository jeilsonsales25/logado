/*Um caixa eletronico deve contar quantas notas de R$ 10 serão entregues para sacar um determinado valor. 
Exemplo: Se o cliente pedir R$ 80, serão entregues 8 notas de R$ 10. Utilize a estrutura: while.*/
let valor = parseFloat(prompt("Valor"))
let nota = (valor/10)
let i = 1
while (i<=10){
 alert(`${i} notas de ${nota} Reais`)
 i++
}

