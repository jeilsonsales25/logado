let quantidadedias = parseInt(prompt("Quantos dias?"))
let primeirodomingo = parseInt(prompt("Primeiro Domingo"))
var dias

for(dias=1; dias<primeirodomingo;dias++){
    document.writeln(dias)
}
document.writeln("<br>")
for(dias=primeirodomingo;dias<=quantidadedias;dias++){
    document.writeln(dias)
}
for(primeirodomingo=primeirodomingo+7;primeirodomingo<quantidadedias;primeirodomingo+=7)
    contdomingos++
{
    alert(contdomingos)
}