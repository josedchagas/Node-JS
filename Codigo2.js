 function esperar(ms){
     return new Promise((resolve)=>{ setTimeout(resolve,ms)})
}

async function assarPizza(numero){
    await esperar(500)
    if(numero == 5){
        throw `A pizza ${numero} queimou`
    }else{
    console.log(`A pizza ${numero} está pronta`)
    }
}

async function prepararPedido (quantidade){
    console.log("Iniciando pedido...")
    for(let i = 1; i<=quantidade; i++){
    try{
        await assarPizza(i)
    } catch (erro){
        console.log(erro)
    }finally{

    }
    }
    console.log("Pedido finalizado")
}

prepararPedido(8)

