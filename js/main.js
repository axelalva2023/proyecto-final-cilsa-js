//Obtenemos los elementos HTML del dom:

const productos = []

const caja = document.getElementById("caja-productos");
const nombre = document.getElementById("inputNombre");
const precio = document.getElementById("inputPrecio");
const imagen = document.getElementById("inputImagen");
const select = document.getElementById("select")
const titulo = document.getElementById("titulo")
const spanNombre = document.getElementById("span-nombre")
const spanPrecio = document.getElementById("span-precio")
const spanEnlace = document.getElementById("span-enlace")
const formulario = document.getElementById("formulario")
const contador = document.getElementById("contador")
//Creamos las funciones:

function agregarProducto() {
    productos.push({nombre: nombre.value, precio: precio.value, img: imagen.value, categoria: select.value})
    renderCard(productos)
}

function renderCard(arr) {
    caja.innerHTML = ""
    arr.map((el, index) =>{
        const {nombre, precio, img, categoria} = el
        caja.innerHTML += `<div>
        <img src="${img}" alt="foto-producto">
        <h3>${nombre} - ${categoria}</h3>
        <p>${precio}</p>
        <button onclick="mensaje(${index})">Agregar al carrito</button>
        <button onclick="eliminarProducto(${index})">Eliminar</button>
    </div>
`
})
}

function mensaje(pos) {
    alert(`El producto ${productos[pos].nombre} fue agregado al carrito`)
}

function eliminarProducto(pos) {
    productos.splice(pos,1);
    renderCard(productos)
    contadorProductos()
}

function cambiarColor() {
    if(select.value == "verduleria"){
        titulo.style.color = "green"
    }
    if(select.value == "electronica"){
        titulo.style.color = "blue"
    }
    if(select.value == "bebidas"){
        titulo.style.color = "red"
    }
}

function validacion() {

    let esValido = true

     spanNombre.textContent = "";
    spanPrecio.textContent = "";
    spanEnlace.textContent = "";

    if(nombre.value.trim() == "" ){
        spanNombre.textContent = "Ingrese un nombre valido"
        esValido = false
    }
    if(precio.value.trim() == ""){
        spanPrecio.textContent = "Ingrese un precio valido"
        esValido = false
    }
    if(Number(precio.value) < 10000){
        spanPrecio.textContent = "Ingrese un precio superior a los 10.000"
        esValido = false
    }
    if(imagen.value.trim() == ""){
        spanEnlace.textContent = "Ingrese una dirreccion de imagen valida"
        esValido = false;
    }
   
    return esValido;
    
}

function contadorProductos() {
    contador.textContent = `TOTAL: (${productos.length})`
}

//Agregamos los eventos:

formulario.addEventListener("submit", (e) => {
    e.preventDefault()
    if(validacion()){
        agregarProducto()
        contadorProductos()
        renderCard(productos)
        nombre.value = ""
        precio.value = ""
        imagen.value = ""
        nombre.focus()
    }
    
})

select.addEventListener("change", () => {
    cambiarColor()
    nombre.focus()
})


