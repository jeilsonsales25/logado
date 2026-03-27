do{
var exameFinal, contEstudantes=0, contAprovados=0, contReprovados=0, contExamefinal=0
var nota1 = parseFloat(prompt("Digite Nota 1"))
contNota1++
var nota2 = parseFloat(prompt("Digite nota 2"))
var media = (nota1+nota2)/2

if(media < 3){
    alert("Reprovado")
contReprovados++

}else if(media>3 && media<6){
    alert("Direito ao exame final")
    exameFinal= parseFloat(prompt("Nota Final"))
    media= (media+exameFinal)/2
    contExamefinal++;

}if(media>5){
        alert("Aprovado")
        contAprovados++
}l
        alert("Reprovado")
}while(nota1!=-1 || nota2!=-1)
    alert(`Alunos no exame final: ${contEstudantes}`)