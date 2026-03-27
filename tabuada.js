/*let vetor1 = []
let vres = []
for(i=0; i<=10;i++){
    vetor1[i]=i+1
let result= vetor1[i]*vres
}
document.writeln(`${vetor1} x ${vres} = ${result}`)*/
const vtabuada =[1,2,3,4,5,6,7,8,9,10]
const vresultado = []
var numero=parseInt(prompt("Numero"))
for(let i=0;i<=10;i++){
    vresultado[i]= vtabuada[i]*numero
}
for(let i=0; i<=10;i++){
    document.writeln(`${numero} x ${vtabuada[i]} = ${vresultado[i]} <br>`)
   
}