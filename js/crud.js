// Perfumes guardados en formato JSON
var perfumes = JSON.parse(localStorage.getItem("perfumes"));

if (perfumes == null) {
    perfumes = [
    {
        "nombre": "Aqua di Gio Profondo"
    },
    {
        "nombre": "Valentino Born in Roma Intense"
    },
    {
        "nombre": "Coral Fantasy de Valentino"
    },
    {
        "nombre": "Invictus EDP"
    },
    {
        "nombre": "Invictus Parfum"
    },
    {
        "nombre": "JPG Le Male"
    },
    {
        "nombre": "JPG Le Beau Le Parfum"
    },
    {
        "nombre": "Myself de YSL"
    },
    {
        "nombre": "Stronger With You Intensely"
    },
    {
        "nombre": "YSL Y Eau de Parfum"
    },
    {
        "nombre": "Creed Aventus Absolu"
    },
    {
        "nombre": "Baccarat Rouge"
    },
    {
        "nombre": "Erba Pura"
    },
    {
        "nombre": "LV Imagination"
    },
    {
        "nombre": "Tom Ford Tobacco Vanille"
    },
    {
        "nombre": "Torino 21"
    }
];
}

function guardar() {
    localStorage.setItem("perfumes", JSON.stringify(perfumes));
    mostrar();
}

// READ: mostrar perfumes
function mostrar() {
    var lista = document.getElementById("listaPerfumes");
    lista.innerHTML = "";

    for (let i = 0; i < perfumes.length; i++) {
        var fila = document.createElement("li");
        fila.textContent = perfumes[i].nombre + " ";
        fila.innerHTML += '<button onclick="modificar(' + i + ')">Editar</button> ' +
            '<button onclick="eliminar(' + i + ')">Eliminar</button>';
        lista.appendChild(fila);
    }
}

// CREATE: añadir un perfume
function anadir() {
    var nombre = document.getElementById("nombrePerfume").value.trim();
    if (nombre != "") {
        perfumes.push({nombre: nombre});
        document.getElementById("nombrePerfume").value = "";
        guardar();
    }
}

// UPDATE: modificar un perfume
function modificar(i) {
    var nombre = prompt("Nuevo nombre:", perfumes[i].nombre);
    if (nombre != null && nombre.trim() != "") {
        perfumes[i].nombre = nombre.trim();
        guardar();
    }
}

// DELETE: eliminar un perfume
function eliminar(i) {
    perfumes.splice(i, 1);
    guardar();
}

guardar();
