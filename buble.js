const numeros = [4, 3, 8, 4, 1]
alert(numeros)
let n = numeros.length

for (let i=0; i<n-1;i++){
    for(let j=0;j<n-1-i;j++){
        if(numeros[j]>numeros[j+1]){
            let temp = numeros[j]
            numeros[j]= numeros[j+1]
            numeros[j+1]=temp
        }
    }
}
alert(numeros)