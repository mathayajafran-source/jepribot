const pertanyaan = document.getElementById("pertanyaan");
const jawaban = document.getElementById("jawaban");

let init = 0;

const botSay = (data) => {
    return [
        "Hallo perkenalkan nama saya Jepribot siapa nama kamu?",
        `Hallo ${data?.nama}, berapa usia kamu?`,
        `Ohhh ${data?.usia}, btw hobi kamu apa?`,
        `wahhh sama dong aku juga hobi ${data?.hobi}, btw punya pacar gak?`,
        `ohh ${data?.pacar} ya, udah kalo gitu, udahan yah?`,
    ]
}

pertanyaan.innerHTML = botSay()[0];

let userData = []

function botStart() {
    init++
    if (init === 1) {
        botDelay({ nama: jawaban.value })
    } else if (init === 2) {
        botDelay({ usia: jawaban.value })
    } else if (init === 3) {
        botDelay({ hobi: jawaban.value })
    } else if (init === 4) {
        botDelay({ pacar: jawaban.value })
    } else if (init === 5) {
        finishing()
    } else {
        botEnd()
    }
}

function botDelay(jawabanUser) {
    setTimeout(() => {
        pertanyaan.innerHTML = botSay(jawabanUser)[init]
    }, [1000])
    userData.push(jawaban.value)
    jawaban.value = ""
    console.log({ userData: userData })
}

function finishing() {
    pertanyaan.innerHTML = `thanks ya ${userData[0]} udah main ke jepribot kali-kali kita ${userData[2]} bareng ya`
    jawaban.value = "siap thanks juga!"
}

function botEnd() {
    window.location.reload()
}