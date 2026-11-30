// setTimeOut() executa uma função depois de um intervalo de tempo especificado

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