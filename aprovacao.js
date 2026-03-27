/*4. Desenvolva um programa em JavaScript que simule a aprovação de um estudante em uma disciplina. Use a estrutura do...while e
-Solicite duas notas dos estudante(digite-1 para encerrar)
-Media menor que 3, estudante reprovado
-Nota entre 3 e 6 (não incluso) direito a exame final
-Se o estudante fazer a final, solicite a nota do exame final
-Recalcule a média, se a média maior que 5, aprovado, senão reprovado
-Mostre quantos estudantes tiveram que fazer a final*/
var notaexamefinal,contEstudantes=0, contReprovados =0, contAprovados =0, contExameFinal =0
do{
    var nota1= parseFloat(prompt("digite nota1"))
    var nota2= parseFloat(prompt("digite nota2"))
    var media =(nota1+nota2)/2
//alert(media)
if(media<=4){
    alert("reprovado")
    contReprovados++
}
else if (media >4 && media<6){
    contExameFinal++
    alert("exame final")
    notaexamefinal=parseFloat(prompt("nota final"))
    media=(media+notaexamefinal)/2
    if(media>5){
        alert("aprovado")
        contAprovados++
    }else{
    alert("reprovado")
    contReprovados++
    }
}
else{
    alert("aprovado")
    contAprovados++
}

}while(nota1!=-1 || nota2!=-1)
    alert(`${contAprovados}\n${contReprovados}\n${contExameFinal}`)