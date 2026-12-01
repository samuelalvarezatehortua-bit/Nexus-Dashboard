const obtener = (selector) => document.querySelector(selector);

const ej1Nombre = obtener('#ej1-nombre');
const ej1Saludar = obtener('#ej1-saludar');
const ej1Resultado = obtener('#ej1-resultado');
if (ej1Nombre && ej1Saludar && ej1Resultado) {
  ej1Saludar.addEventListener('click', () => {
    const valor = ej1Nombre.value.trim();
    ej1Resultado.textContent = valor ? `¡Hola, ${valor}! Bienvenida.` : 'Por favor, escribe primero un nombre.';
    ej1Resultado.className = valor ? 'mt-3 min-h-12 rounded-lg bg-morado-principal p-3' : 'mt-3 min-h-12 rounded-lg bg-rojo-vino p-3';
  });
}

const ej2Contador = obtener('#ej2-contador');
const ej2Sumar = obtener('#ej2-sumar');
const ej2Reiniciar = obtener('#ej2-reiniciar');
if (ej2Contador && ej2Sumar && ej2Reiniciar) {
  let cantidad = 0;
  const actualizarEj2 = () => {
    ej2Contador.textContent = cantidad;
    ej2Contador.className = cantidad >= 10 ? 'text-green-400' : '';
  };
  ej2Sumar.addEventListener('click', () => { cantidad++; actualizarEj2(); });
  ej2Reiniciar.addEventListener('click', () => { cantidad = 0; actualizarEj2(); });
}

const ej3Texto = obtener('#ej3-texto');
const ej3Vista = obtener('#ej3-vista');
if (ej3Texto && ej3Vista) {
  ej3Texto.addEventListener('input', () => { ej3Vista.textContent = ej3Texto.value; });
}

const ej4Color = obtener('#ej4-color');
const ej4Tarjeta = obtener('#ej4-tarjeta');
if (ej4Color && ej4Tarjeta) {
  ej4Color.addEventListener('change', () => { ej4Tarjeta.style.backgroundColor = ej4Color.value; });
}

const ej5Tarea = obtener('#ej5-tarea');
const ej5Resultado = obtener('#ej5-resultado');
if (ej5Tarea && ej5Resultado) {
  ej5Tarea.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter' && ej5Tarea.value.trim()) {
      ej5Resultado.textContent = `Nueva tarea: ${ej5Tarea.value.trim()}`;
      ej5Tarea.value = '';
    }
  });
}

const ej6Peso = obtener('#ej6-peso');
const ej6Estatura = obtener('#ej6-estatura');
const ej6Calcular = obtener('#ej6-calcular');
const ej6Resultado = obtener('#ej6-resultado');
if (ej6Peso && ej6Estatura && ej6Calcular && ej6Resultado) {
  ej6Calcular.addEventListener('click', () => {
    const peso = Number(ej6Peso.value);
    const estatura = Number(ej6Estatura.value);
    if (peso <= 0 || estatura <= 0 || !Number.isFinite(peso) || !Number.isFinite(estatura)) {
      ej6Resultado.textContent = 'Completa peso y estatura con números válidos.';
      ej6Resultado.className = 'mt-3 min-h-12 rounded-lg bg-rojo-vino p-3';
      return;
    }
    ej6Resultado.textContent = `Tu IMC es ${(peso / (estatura * estatura)).toFixed(2)}`;
    ej6Resultado.className = 'mt-3 min-h-12 rounded-lg bg-morado-principal p-3';
  });
}

const ej7Clave = obtener('#ej7-clave');
const ej7Ayuda = obtener('#ej7-ayuda');
if (ej7Clave && ej7Ayuda) {
  ej7Clave.addEventListener('input', () => {
    const longitud = ej7Clave.value.length;
    if (longitud < 6) {
      ej7Ayuda.textContent = 'Contraseña muy corta';
      ej7Ayuda.className = 'mt-3 rounded-lg bg-rojo-vino p-3';
    } else if (longitud <= 9) {
      ej7Ayuda.textContent = 'Contraseña aceptable';
      ej7Ayuda.className = 'mt-3 rounded-lg bg-yellow-500 p-3';
    } else {
      ej7Ayuda.textContent = 'Contraseña fuerte';
      ej7Ayuda.className = 'mt-3 rounded-lg bg-green-400 p-3';
    }
  });
}

const ej8Producto = obtener('#ej8-producto');
const ej8Agregar = obtener('#ej8-agregar');
const ej8Lista = obtener('#ej8-lista');
const ej8Aviso = obtener('#ej8-aviso');
if (ej8Producto && ej8Agregar && ej8Lista && ej8Aviso) {
  ej8Agregar.addEventListener('click', () => {
    const valor = ej8Producto.value.trim();
    if (!valor) {
      ej8Aviso.textContent = 'Escribe un producto antes de agregarlo.';
      ej8Aviso.className = 'mt-3 rounded-lg bg-rojo-vino p-3';
      return;
    }
    const item = document.createElement('li');
    item.textContent = valor;
    ej8Lista.append(item);
    ej8Producto.value = '';
    ej8Aviso.textContent = 'Producto agregado.';
    ej8Aviso.className = 'mt-3 rounded-lg bg-morado-principal p-3';
    ej8Producto.focus();
  });
}

const ej9Nombre = obtener('#ej9-nombre');
const ej9Profesion = obtener('#ej9-profesion');
const ej9Foto = obtener('#ej9-foto');
const ej9Imagen = obtener('#ej9-imagen');
const ej9NombreVista = obtener('#ej9-nombreVista');
const ej9ProfesionVista = obtener('#ej9-profesionVista');
if (ej9Nombre && ej9Profesion && ej9Foto && ej9Imagen && ej9NombreVista && ej9ProfesionVista) {
  ej9Nombre.addEventListener('input', () => { ej9NombreVista.textContent = ej9Nombre.value || 'Tu nombre'; });
  ej9Profesion.addEventListener('input', () => { ej9ProfesionVista.textContent = ej9Profesion.value || 'Tu profesión'; });
  ej9Foto.addEventListener('input', () => { if (ej9Foto.value.trim()) ej9Imagen.src = ej9Foto.value.trim(); });
}

const ej10Luces = {
  rojo: obtener('#ej10-rojo'),
  amarillo: obtener('#ej10-amarillo'),
  verde: obtener('#ej10-verde')
};
const ej10Estado = obtener('#ej10-estado');
const ej10Botones = document.querySelectorAll('[data-ej10-luz]');
if (ej10Estado && ej10Botones.length) {
  ej10Botones.forEach((boton) => {
    boton.addEventListener('click', () => {
      Object.values(ej10Luces).forEach((luz) => { if (luz) luz.style.backgroundColor = 'rgb(255 255 255 / 0.2)'; });
      if (ej10Luces[boton.dataset.ej10Luz]) ej10Luces[boton.dataset.ej10Luz].style.backgroundColor = boton.dataset.ej10Luz === 'rojo' ? '#5E060F' : boton.dataset.ej10Luz === 'amarillo' ? '#ffe869' : '#37FD12';
      ej10Estado.textContent = boton.dataset.ej10Mensaje;
      ej10Estado.className = 'mt-3 rounded-lg bg-gray-800 p-3';
    });
  });
}

const ej11Registro = obtener('#ej11-registro');
if (ej11Registro) {
  ej11Registro.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const nombre = obtener('#ej11-nombre').value.trim();
    const correo = obtener('#ej11-correo').value.trim();
    const edad = Number(obtener('#ej11-edad').value);
    const nombreError = obtener('#ej11-errorNombre');
    const correoError = obtener('#ej11-errorCorreo');
    const edadError = obtener('#ej11-errorEdad');
    nombreError.textContent = nombre ? '' : 'Escribe tu nombre';
    correoError.textContent = correo.includes('@') ? '' : 'Escribe un correo válido';
    edadError.textContent = edad >= 18 ? '' : 'La edad debe ser mayor o igual a 18';
    [nombreError, correoError, edadError].forEach((elemento) => { elemento.className = elemento.textContent ? 'bg-rojo-vino px-2 py-1' : 'text-white'; });
    const mensaje = obtener('#ej11-mensaje');
    const correcto = nombre && correo.includes('@') && edad >= 18;
    mensaje.textContent = correcto ? 'Registro completado correctamente' : 'Revisa los campos indicados';
    mensaje.className = correcto ? 'mt-3 rounded-lg bg-morado-principal p-3' : 'mt-3 rounded-lg bg-rojo-vino p-3';
  });
}

const ej12Numero = obtener('#ej12-numero');
const ej12Generar = obtener('#ej12-generar');
const ej12Resultado = obtener('#ej12-resultado');
if (ej12Numero && ej12Generar && ej12Resultado) {
  ej12Generar.addEventListener('click', () => {
    const numero = Number(ej12Numero.value);
    if (!Number.isFinite(numero)) {
      ej12Resultado.textContent = 'Escribe un número válido.';
      ej12Resultado.className = 'mt-3 rounded-lg bg-rojo-vino p-3';
      return;
    }
    ej12Resultado.innerHTML = `<h3 class="mb-2 text-xl font-bold">Tabla del ${numero}</h3>`;
    const tabla = document.createElement('table');
    tabla.className = 'w-full text-left';
    for (let i = 1; i <= 10; i++) {
      const fila = tabla.insertRow();
      fila.className = 'border-b border-white/20';
      fila.insertCell().textContent = `${numero} × ${i}`;
      fila.insertCell().textContent = numero * i;
    }
    ej12Resultado.append(tabla);
  });
}

const ej13Principal = obtener('#ej13-principal');
const ej13Titulo = obtener('#ej13-titulo');
const ej13Miniaturas = document.querySelectorAll('#ej13-miniaturas button');
if (ej13Principal && ej13Titulo && ej13Miniaturas.length) {
  ej13Miniaturas.forEach((miniatura) => {
    miniatura.addEventListener('click', () => {
      ej13Principal.src = miniatura.dataset.src;
      ej13Titulo.textContent = miniatura.dataset.titulo;
      ej13Miniaturas.forEach((item) => item.classList.remove('ring-4', 'ring-morado-principal'));
      miniatura.classList.add('ring-4', 'ring-morado-principal');
    });
  });
}

const ej14Presupuesto = obtener('#ej14-presupuesto');
const ej14Gasto = obtener('#ej14-gasto');
const ej14Valor = obtener('#ej14-valor');
const ej14Agregar = obtener('#ej14-agregar');
const ej14Lista = obtener('#ej14-lista');
const ej14Resumen = obtener('#ej14-resumen');
if (ej14Presupuesto && ej14Gasto && ej14Valor && ej14Agregar && ej14Lista && ej14Resumen) {
  const gastos = [];
  const actualizarEj14 = () => {
    const presupuesto = Number(ej14Presupuesto.value) || 0;
    const total = gastos.reduce((suma, gasto) => suma + gasto.valor, 0);
    const restante = presupuesto - total;
    ej14Resumen.innerHTML = `Presupuesto: $${presupuesto.toFixed(2)}<br>Total gastado: $${total.toFixed(2)}<br>Dinero restante: <strong>$${restante.toFixed(2)}</strong>${restante < 0 ? '<br>Has superado tu presupuesto' : ''}`;
    ej14Resumen.className = restante < 0 ? 'mt-3 rounded-lg bg-rojo-vino p-3' : 'mt-3 rounded-lg bg-morado-oscuro p-3';
  };
  ej14Presupuesto.addEventListener('input', actualizarEj14);
  ej14Agregar.addEventListener('click', () => {
    const nombre = ej14Gasto.value.trim();
    const valor = Number(ej14Valor.value);
    if (!nombre || valor <= 0 || !Number.isFinite(valor)) return;
    gastos.push({ nombre, valor });
    const item = document.createElement('li');
    item.textContent = `${nombre}: $${valor.toFixed(2)}`;
    ej14Lista.append(item);
    ej14Gasto.value = '';
    ej14Valor.value = '';
    actualizarEj14();
  });
  actualizarEj14();
}

const ej15Tarea = obtener('#ej15-tarea');
const ej15Prioridad = obtener('#ej15-prioridad');
const ej15Agregar = obtener('#ej15-agregar');
const ej15Lista = obtener('#ej15-lista');
const ej15Pendientes = obtener('#ej15-pendientes');
if (ej15Tarea && ej15Prioridad && ej15Agregar && ej15Lista && ej15Pendientes) {
  let pendientes = 0;
  const actualizarEj15 = () => { ej15Pendientes.textContent = pendientes; };
  ej15Agregar.addEventListener('click', () => {
    const valor = ej15Tarea.value.trim();
    if (!valor) return;
    const item = document.createElement('li');
    const texto = document.createElement('span');
    const completar = document.createElement('button');
    const eliminar = document.createElement('button');
    texto.textContent = `${valor} — Prioridad: ${ej15Prioridad.value}`;
    completar.textContent = 'Completar';
    eliminar.textContent = 'Eliminar';
    completar.className = 'rounded-lg bg-morado-principal px-3 py-2 text-sm font-bold hover:opacity-80';
    eliminar.className = 'rounded-lg bg-rojo-oscuro px-3 py-2 text-sm font-bold hover:opacity-80';
    const acciones = document.createElement('span');
    acciones.className = 'flex gap-2';
    acciones.append(completar, eliminar);
    item.className = 'flex flex-wrap items-center justify-between gap-3 rounded-lg bg-morado-oscuro p-3';
    item.append(texto, acciones);
    completar.addEventListener('click', () => {
      if (item.dataset.completada === 'true') return;
      item.dataset.completada = 'true';
      texto.classList.add('line-through', 'opacity-60');
      pendientes--;
      actualizarEj15();
    });
    eliminar.addEventListener('click', () => {
      if (item.dataset.completada !== 'true') pendientes--;
      item.remove();
      actualizarEj15();
    });
    ej15Lista.append(item);
    pendientes++;
    actualizarEj15();
    ej15Tarea.value = '';
    ej15Tarea.focus();
  });
}
