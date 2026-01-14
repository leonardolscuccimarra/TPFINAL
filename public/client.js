const socket = io();
const lista = document.getElementById('lista');
const btnPost = document.getElementById('btnPost');
const btnPut = document.getElementById('btnPut');
const btnDelete = document.getElementById('btnDelete');
const btnGoTo = document.getElementById('btnGoTo');
const limit = document.currentScript.getAttribute('limit');

// title: String

// description: String

// code: String

// price: Number

// status: Boolean

// stock: Number

// category: String

// thumbnails: Array de Strings (rutas donde están almacenadas las imágenes del producto).

btnPost.addEventListener('click', async () => {
  const { value: formValues } = await Swal.fire({
    title: "Añadir Producto a la Base de Datos",
    showCancelButton: true,
    html: `
      <input id="title-input" input placeholder="Titulo" class="swal2-input">
      <input id="desc-input" input placeholder="Descripción" class="swal2-input">
      <input id="code-input" input placeholder="Código" class="swal2-input">
      <input id="price-input" input placeholder="Precio" class="swal2-input">
      <input id="stock-input" input placeholder="Stock" class="swal2-input">
      <input id="category-input" input placeholder="Categoria" class="swal2-input">   
    `,
    focusConfirm: false,
    preConfirm: () => {
      return {
        title: document.getElementById("title-input").value,
        description: document.getElementById("desc-input").value,
        code: document.getElementById("code-input").value,
        price: document.getElementById("price-input").value,
        stock: document.getElementById("stock-input").value,
        category: document.getElementById("category-input").value,
        status: true
      }
    }
  });
  if (formValues) {
    await Swal.fire({
      title: "Verifique que los datos sean Correctos",
      text: `Titulo: ${formValues.title}<br>\
        Descripción: ${formValues.description}<br>\
        Codigo: ${formValues.code}<br>\
        Precio: $${formValues.price}<br>\
        Stock: ${formValues.stock}<br>\
        Categoria: ${formValues.category}`,
      showDenyButton: true,
      confirmButtonText: "Guardar",
      denyButtonText: `No Guardar`
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await fetch(`http://localhost:8080/api/products/?limit=${limit}`, {
            method: `post`,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formValues)
          });

          await Swal.fire(`${formValues.title} añadido exitosamente`, "", "success");
        } catch (err) {
          await Swal.fire("Error al cargar producto", `${err}`, "error");
        }
      } else { await Swal.fire("Carga Cancelada", "", "info") };
    });
  } else { await Swal.fire("Datos Vacios", "", "info") }
});

btnPut.addEventListener('click', async () => {
  let rawData
  const { value: pid } = await Swal.fire({
    title: "ID del Objeto a Modificar",
    theme: 'auto',
    input: "text",
    showCancelButton: true,
    inputValidator: (value) => {
      if (!value) {
        return "Introduce un ID";
      }
    }
  });
  try {
    const res = await fetch(`http://localhost:8080/api/products/${pid}`);
    rawData = await res.json();

    const { value: formValues } = await Swal.fire({
      title: "Añadir Producto a la Base de Datos",
      showCancelButton: true,
      html: `
      <input id="title-input" input placeholder="Titulo" input value="${rawData.title}" class="swal2-input">
      <input id="desc-input" input placeholder="Descripción" input value="${rawData.description}" class="swal2-input">
      <input id="code-input" input placeholder="Código" input value="${rawData.code}" class="swal2-input">
      <input id="price-input" input placeholder="Precio" input value="${rawData.price}" class="swal2-input">
      <input id="stock-input" input placeholder="Stock" input value="${rawData.stock}" class="swal2-input">
      <input id="category-input" input placeholder="Categoria" input value="${rawData.category}" class="swal2-input">   
    `,
      focusConfirm: false,
      preConfirm: () => {
        return {
          title: document.getElementById("title-input").value,
          description: document.getElementById("desc-input").value,
          code: document.getElementById("code-input").value,
          price: document.getElementById("price-input").value,
          stock: document.getElementById("stock-input").value,
          category: document.getElementById("category-input").value,
          status: true
        }
      }
    });
    if (formValues) {
      await Swal.fire({
        title: "Verifique que los datos sean Correctos",
        text: `Titulo: ${formValues.title}<br>\
        Descripción: ${formValues.desc}<br>\
        Codigo: ${formValues.code}<br>\
        Precio: $${formValues.price}<br>\
        Stock: ${formValues.stock}<br>\
        Categoria: ${formValues.category}`,
        showDenyButton: true,
        confirmButtonText: "Guardar",
        denyButtonText: `No Guardar`
      }).then(async (result) => {
        if (result.isConfirmed) {
          try {
            await fetch(`http://localhost:8080/api/products/${pid}`, {
              method: `put`,
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(formValues)
            });

            await Swal.fire(`${formValues.title} modificado exitosamente`, "", "success");
          } catch (err) {
            await Swal.fire("Error al modificar producto", `${err}`, "error");
          }
        } else { await Swal.fire("Modificación Cancelada", "", "info") };
      });
    } else { await Swal.fire("Datos Vacios", "", "info") }

  } catch (err) {
    Swal.fire("Error al conectar con la API", `${err}`, "error");
  }
});

btnDelete.addEventListener('click', async () => {
  const { value: pid } = await Swal.fire({
    title: "ID del Objeto a Eliminar",
    theme: 'auto',
    input: "text",
    showCancelButton: true,
    inputValidator: (value) => {
      if (!value) {
        return "Introduce un ID";
      }
    }
  });

  try {
    const res = await fetch(`http://localhost:8080/api/products/${pid}`, {
      method: `delete`,
    });
    if (res.ok) { swal.fire(`Producto eliminado exitosamente`, "", "success"); }
    else { swal.fire(`La respuesta de la API no es OK`, "", "error"); }
  } catch (err) {
    swal.fire("Error al conectar con la API", `${err}`, "error");
  }
});

//LIST

function updateList(data) {
  lista.innerHTML = "";
  data.forEach(o => {
    const li = document.createElement('li');
    li.textContent = `${o.title}: ${o.price} || ${o.category} || ID:${o._id} ${o.status ? `✅ Stock: ${o.stock}` : '❌'}`
    lista.appendChild(li);
  });
};

//PAGE BUTTONS

btnGoTo.addEventListener('click', async () => {
  const { value: page } = await Swal.fire({
    title: "Ir a Pagina",
    theme: 'auto',
    input: "text",
    showCancelButton: true,
    inputValidator: (value) => {
      if (!parseInt(value)) {
        return "Introduce un número de página valido;"
      }
    }
  });

  window.location.href = `http://localhost:8080/realtimeproducts?limit=${limit}&page=${page}`
});



//SOCKET

socket.on('update', updateList)
