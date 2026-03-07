/*
function assarPizza(numero){
    setTimeout(() => {
        console.log(`A Pizza ${numero} está pronta!`)
    }, 2000);
}
function prepararPedido(quantidade){
    console.log("Iniciando pedido...")
    for(let i = 1; i<= quantidade; i++){
        assarPizza(i)
    }
    console.log("Pedido finalizado")
}
prepararPedido(10)
*/

function assarPizza(numero, deuCerto){
    const promise = new Promise ((resolve, reject)=>{
        setTimeout(()=>{
            if(deuCerto){
                console.log(`A Pizza ${numero} está pronta!`)
                resolve(`Número da pizza`)
            }else{
                reject(`A pizza ${numero} queimou!`)
            }
        }, 1000)
    })


    return promise
}

console.log("Iniciando pedido...")
assarPizza(1, true)
            .then(()=>{
                return assarPizza(2, true)
            })
            .then(()=>{
                return assarPizza(3, true)
            })
            .then(()=>{
                console.log("Pedido finalizado")
            })
            .catch((erro)=>{
                console.log(erro)
            })
            .finally(()=>{
                console.log("Processo finalizado")
            })

