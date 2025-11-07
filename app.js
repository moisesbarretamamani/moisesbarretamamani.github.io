//datos json
const productosJSON = [
    {
        id: 1,
        nombre: "Cafe Mola",
        precio: 70.00,
        descripcion: "Exquisito cafe con chocolate y crema",
        imagen: "imagenes/cafe-moka.jpg"
    },
    {
        id: 2,
        nombre: "Te verde",
        precio: 50.00,
        descripcion: "Hoja de te verde",
        imagen: "imagenes/te-verde.jfif"
    },
    {
        id: 3,
        nombre: "Smootie de frutas",
        precio: 40.00,
        descripcion: "Mecla de frutas",
        imagen: "imagenes/smoothie.jpg  "
    }
]
// funcion principal
function mostrarProducto(){
    const contenedor = document.querySelector('#contenedor-productos')

    // recorrer
    productosJSON.forEach(productos => {

        // desde javascript se creara un contenedor div
        const card = document.createElement('div')

        // asignar al contenedor una clase
        card.classList.add('productos-card')

        // construir la tarjeta (en javaScript)
        card.innerHTML = `
        <h2> ${productos.nombre} </h2>
        <p> ${productos.descripcion} </p>
        <img src="${productos.imagen}" width="300px" height="300px"> </img>
        <p> Precio: ${productos.precio}</p>
        <button data-id="${productos.id}"> Agregar al carrito </button>
        `
    // inserta el nuevo elemento a la tarjeta
    contenedor.appendChild(card);
    })
}
// llamar a la funcion
mostrarProducto();