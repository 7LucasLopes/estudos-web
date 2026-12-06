// setTimeOut() executa uma função depois de um intervalo de tempo especificado
/*
setTimeout(() => {
    console.log("Olá, Lucas Lopes");
}, 2000);// tempo em milissegundos

// setInterval() executa uma função a cada tempo espeificado

let value = 10;

const interval = setInterval(() => {
    console.log(value);
    value += 10;

    if (value === 50) {
        console.log("God is good!");

        // Interrompe o intervalo de execuções
        clearInterval(interval)
    }
}, 2000);
*/

// Função que retorna uma Promise.

function asyncFunction() {
    return new Promise((resolve, reject) => {
        // Simula uma operação assíncrona 
        setTimeout(() => {
            const isSuccess = false

            if (isSuccess) {
                resolve("A operação foi concluída com sucesso!")
            }
            else {
                reject("Aldo deu errado")
            }
        }, 3000)
    })
}
/*
asyncFunction()
    .then((response) => {
        console.log("Sucesso:", response);
    })
    .catch((error) => {
        console.log("Erro:", error)
    })
    .finally(() => {{
        console.log("Fim da execução")
    }})
*/

async function fetch() {
    try {
        const response = await asyncFunction();
        console.log("Sucesso:", response)
    } catch (error) {
        console.log("Erro:", error)
    } finally {
        console.log("Fim da execução")
    }
}

fetch()