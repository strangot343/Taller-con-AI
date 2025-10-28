const inputTarea = document.getElementById('tarea');
const btnAgregar = document.getElementById('btn-agregar');
const tbody = document.querySelector('tbody');

let tareas = JSON.parse(localStorage.getItem('tareas')) || [];
let tareaEditando = null;

// Renderizar tareas
function renderTareas() {
  tbody.innerHTML = '';
  tareas.forEach((tarea, index) => {
    const fila = document.createElement('tr');
    const celdaTexto = document.createElement('td');
    celdaTexto.textContent = tarea;

    const celdaAcciones = document.createElement('td');

    const btnEditar = document.createElement('button');
    btnEditar.textContent = 'Editar';
    btnEditar.style.marginRight = '10px';
    btnEditar.addEventListener('click', () => {
      inputTarea.value = tarea;
      tareaEditando = index;
    });

    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.addEventListener('click', () => {
      tareas.splice(index, 1);
      guardarTareas();
      renderTareas();
    });

    celdaAcciones.appendChild(btnEditar);
    celdaAcciones.appendChild(btnEliminar);

    fila.appendChild(celdaTexto);
    fila.appendChild(celdaAcciones);
    tbody.appendChild(fila);
  });
}

// Guardar en localStorage
function guardarTareas() {
  localStorage.setItem('tareas', JSON.stringify(tareas));
}

// Agregar o editar tarea
btnAgregar.addEventListener('click', () => {
  const texto = inputTarea.value.trim();
  if (texto.length < 10 || texto.length > 100) {
    alert('La tarea debe tener entre 10 y 100 caracteres.');
    return;
  }

  if (tareaEditando !== null) {
    tareas[tareaEditando] = texto;
    tareaEditando = null;
  } else {
    tareas.push(texto);
  }

  inputTarea.value = '';
  guardarTareas();
  renderTareas();
});

// Inicializar
renderTareas();
