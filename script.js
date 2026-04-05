let count = 0

const value = document.getElementById("value")
const inc = document.getElementById("increment")
const dec = document.getElementById("decrement")

inc.onclick = () => {
  count++
  value.textContent = count
  value.style.color = "green"
}

dec.onclick = () => {
  if (count > 0) {
    count--
    value.textContent = count
    value.style.color = "red"
  }
}

const box = document.getElementById("box")
const coords = document.getElementById("coords")

box.onmousemove = (e) => {
  const rect = box.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  coords.textContent = `x: ${Math.floor(x)} y: ${Math.floor(y)}` 
}


const input = document.getElementById("colorInput")

input.oninput = () => {
  document.body.style.background = input.value
}