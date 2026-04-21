let total = 0;

const agregarGasto = () =>
{
const descripcion = document.getElementById("descripcion").value.trim();
const monto = parseFloat(document.getElementById("monto").value);

//si esta vacio o que no haya valor (numero)
if(descripcion === "" || isNaN(monto) )
{
alert("Datos invalidos");
return;
}


};

//ubicar la lista
const lista = document.getElementById("lista");

//crear la lista
const li = document.createElement("li");

//acceder adentro de la lista
li.innerHTML = ${descripcion} - $${monto} <button class="delete">X</button>;



li.querySelector("button").onclick = () => {
total = total - monto;
//actualizar el texto del html y es igual al redondeo de esa cantidad
document.getElementById("total").textContent = total.toFixed(2);
li.remove();
};



//que lo que creamos en la lista "li" se va a agregar a la lista existente
lista.appendChild(li);

//actualizar las cantidades a favor
total = total + monto;
document.getElementById("total").textContent = total.toFixed(2);

//actualizar variables pero de texto
document.getElementById("descripcion").value = "";
document.getElementById("monto").value = "";