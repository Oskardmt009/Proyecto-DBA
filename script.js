// Leer el archivo JSON y mostrar la información
fetch('dba6.json')
  .then(response => response.json())
  .then(data => {
      const contenidoDiv = document.getElementById('contenido');

      // Mostrar el título
      const titulo = document.createElement('h1');
      titulo.textContent = data.titulo;
      contenidoDiv.appendChild(titulo);

      // Mostrar cada DBA y sus evidencias
      data.DBA.forEach(dba => {
          const subtitulo = document.createElement('h2');
          subtitulo.textContent = `DBA ${dba.numero}`;
          contenidoDiv.appendChild(subtitulo);

          const descripcion = document.createElement('p');
          descripcion.textContent = dba.enunciado;
          contenidoDiv.appendChild(descripcion);

          const lista = document.createElement('ul');
          dba.evidencias.forEach(ev => {
              const li = document.createElement('li');
              li.textContent = ev;
              lista.appendChild(li);
          });
          contenidoDiv.appendChild(lista);
      });
  })
  .catch(error => console.error('Error al cargar el JSON:', error));
