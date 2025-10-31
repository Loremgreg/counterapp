// document.getElementById("count-el").innerText = 5 

let countEl = document.getElementById("count-el")
let count = 0

function increment() {
    console.log(count += 1)
    countEl.innerText = count
}

function save() {
    console.log(count)

}
save()
