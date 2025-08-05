# Laboratorio Módulo 3 - Variables

Para desarrollar este proyecto partimos de los archivos del sandbox de TypeScript.

Pasos:

- Clonate el proyecto.
- Instala las dependencias con `npm install`.
- Ejecuta el sandbox con `npm run dev`.
- Abre el navegador en `http://localhost:5173/` (si ese puerto no te funciona, mira en la consola donde has hecho el build, puede que este ocupado y se haya abierto en otro puerto).

## Ver el laboratorio

Para visualizar el ejercicio es necesario inspeccionar la página desde el navegador y abrir la consola.

## Declaración de variables

Creamos como _objeto_ cada uno de los grupos, sin olvidarnos de tiparlo para evitar cualquier error más adelante.

Con `interface Grupo` declaramos el tipo de datos que vamos a introducir en la definición de los objetos (nuestros grupos musicales). Después debemos añadir esta **interface** a cada objeto con `: Grupo` al declarar la constante.

<img src="./images-readme/01-tipado.png" alt="tipado de variables" title="tipado de variables" />

Como queremos que el dato del género musical sea introducido como una variable, lo definimos y hacemos los cambios en la propiedad **gender** de cada uno de los objetos.

<img src="./images-readme/02-gender.png" alt="declaración del género musical como variable" title="declaración del género musical como variable" />

## Estilos

Para mostrar en consola diferentes estilos es necesario declararlos como una variable que posteriormente aplicaremos.
Así creamos un estilo de **texto en negrita**, con **fuente a 18px** y con un fondo **verde**

`const titleStyle = "font-weight: bold; font-size: 18px; background-color: green";`

Para aplicarlo debemos colocar `%c` en la llamada del resultado que hacemos en `console.log`. Y tras cerrar la declaración del contenido, llamamos a la variable `titleStyle`. A partir de donde hemos colocado `%c`, todo el texto que aparezca detrás tendrá aplicado este estilo.

Como queremos que el estilo `titleStyle`solo se aplique a una parte del texto, debemos colocar otro `%c`para indicar que queremos volver al _estilo anterior_ o aplicar una nueva variable.

El _estilo anterior_ es igual = a _estilo vacio_.
`const emptyStyle = " ";`

## Mostramos el resultado por consola

Ahora con todas las variables declaradas, procedemos a reflejar el resultado por consola. Así se vería la llamada a los datos del primer grupo musical:

```
console.log(
`%c${grupoA.name}%c / ${grupoA.fundationYear} / Activo: ${grupoA.active} / ${grupoA.gender}`,
titleStyle,
emptyStyle
);
```

<img src="./images-readme/03-resultado.png" alt="resultado por consola de un grupo" title="resultado por consola de un grupo" />
