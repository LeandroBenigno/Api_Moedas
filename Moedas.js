const entrada = document.getElementById("entrada")
const button = document.getElementById("button")
const display = document.getElementById("display")
const de = document.getElementById("de")
const para = document.getElementById("para")

const converter = async () => {
    const valor = entrada.value
    const moedaDe = de.value
    const moedaPara = para.value

    if (!valor || valor <= 0) {
        display.innerText = "Digite um valor válido"
        return
    }

    const resposta = await fetch(
        `https://api.frankfurter.app/latest?amount=${valor}&from=${moedaDe}&to=${moedaPara}`
    )

    const dados = await resposta.json()
    const resultado = dados.rates[moedaPara]

    display.innerText = `${valor} ${moedaDe} = ${resultado.toFixed(2)} ${moedaPara}`
}

button.addEventListener("click", converter)