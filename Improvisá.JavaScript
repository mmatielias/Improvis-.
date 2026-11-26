console.log("¡Bienvenido a Improvisá");

//Seleccionar elementos del html
const buscador = document.getElementById("buscador-ingredientes");
const botonBuscar = document.getElementById("btn-buscar");
const listaRecetas = document.getElementById("lista-recetas");

//Recetas disponibles
const recetas = [
    {
        nombre: "Tortilla de papa",
        ingredientes: ["huevos", "papa", "cebolla", "sal", "aceite"],
        cantidades: ["4 huevos", " 3 papas medianas", " 1/2 cebolla", " sal", " aceite"],
        dificultad: "Fácil",
        categoria: "Almuerzo",
        procedimiento: ["Primero; cortar las papas en rodajas finas. Colocar abundante aceite en una sarten a fuego fuerte, esperar a que esté tibio y colocar las papas, dejarlas por aprox. 5 minutos. Mientras tanto, cortamos la cebolla en julianas y agregamos al sarten revolviendo suavemente. Una vez incorporado, añadimos sal a gusto, bajamos el fuego al mínimo y tapamos la sarten. Dejándola por unos 15-20 minutos, una vez cocidas, pasamos a colarlas hasta que baje todo el aceite. En un bowl, colocamos los 4 huevos con un poco de sal y los batimos bien, a esto le agregamos la preparación anterior y batimos nuevamente. Finalmente, se coloca un chorrito de aceite en un sarten a fuego fuerte, una vez caliente; vertimos la mezcla y movemos la sarten agitándola durante aprox. 30 segundos. Luego de esto bajamos el fuego y con una espátula vamos corriendo los bordes, así durante unos 5 minutos. Una vez finalizados la damos vuelta y dejamos cocer otros 3-4 minutos. Ahora, espera que se enfríe y ¡listo!"]
    },
    {
        nombre: "Pizza",
        ingredientes: ["harina", "agua", "aceite de oliva", "levadura", "sal", "salsa de tomate", "queso"],
        cantidades: ["250g de harina 0000", " 150cc de agua", " 20cc de aceite de oliva", " 12g de levadura", " sal", " 100cc de salsa de tomate", " 500g de queso mozzarella"],
        dificultad: "Media",
        categoria: "Cena",
        procedimiento: ["Comenzá formando una corona con la harina en la mesada, en el centro de esta incorpora la sal, la levadura y un poco de agua. Amasá intentando formar una masa mientras añadís el aceite, una vez que lo logres; se debe tapar la masa y dejar leudar aprox. hasta duplicar su volúmen. Colocar en una asadera previamente aceitada y estirar a mano con la forma deseada, hornear a 200°C hasta que se torne de un color dorado. Finalmente, retirar del horno y colocar los aderezos deseados."]
    },
    {
        nombre: "Omelete relleno",
        ingredientes: ["huevos", "sal", "pimienta", "ciboulette", "queso", "jamon", "choclo", "tomate"],
        cantidades: ["3 huevos", " sal", " pimienta", " ciboulette picado", " 1 feta de queso", " 1 feta de jamon", " 1/2 taza de choclo", " 1/2 taza de tomate en cubitos"],
        dificultad: "Fácil",
        categoria: "Almuerzo",
        procedimiento: ["En un bowl, añadir los huevos, sal, pimienta y cibolette a gusto y batir. Pasar la mezcla a un sarten a fuego medio previamente aceitado, cocinar hasta que los bordes se vean ligeramente dorados y agregar los demás ingredientes en el centro de la preparación. Una vez se encuentre medianamente derretido el queso, doblamos el omelette por la mitad con ayuda de una espátula. Servimos, esperamos a que enfríe y ¡listo!."]
    },
     {
        nombre: "Ensalada de pasta y pollo",
        ingredientes: ["huevos", "pasta", "pollo", "palta", "queso", "cebolla", "aceite", "tomate", "sal"],
        cantidades: ["2 huevos", " sal", " 180g de pasta", " 220g de pechuga de pollo", " queso en cubitos", " 1 palta", " 1/2 cebolla", " 1 tomate"],
        dificultad: "Fácil",
        categoria: "Almuerzo",
        procedimiento: ["Comienza cociendo la pasta el tiempo necesario, mientras tanto limpriamos y cortamos la pechuga de pollo y la cebolla, ambos en pequeños trozos y los cocinamos en una sarten a fuego medio con un poco de aceite. A su vez, hervimos los huevos y los cortamos junto con el tomate, la palta y el queso. Finalmente, juntamos todo en un bowl y agregamos un poco de aceite y sal a gusto. ¡Y listo!"]
    },
    {
        nombre: "Tostadas sin harina",
        ingredientes: ["galletas de arroz", "huevos", "palta", "limon", "sal"],
        cantidades: ["galletas de arroz", " sal", " 1 palta", " 2 huevos", " jugo de 1/2 limon"],
        dificultad: "Muy fácil",
        categoria: "Desayuno",
        procedimiento: ["Inicia cortando la palta y písandola en un bowl, a esta le agregamos el jugo de limon y la sal. Por otro lado, hervimos los huevos hasta que estén cocidos. Para finalizar, huntamos la palta en las galletas de arroz, cortamos los huevos y los colocamos encima."]
    },
    {
    nombre: "Mousse de chocolate",
    ingredientes: ["chocolate", "crema de leche", "frutillas", "frambuesas"],
    cantidades: ["100g de chocolate negro amargo", " 200ml de crema de leche", " frutillas y frambuesas a gusto"],
    dificultad: "Muy fácil",
    categoria: "Postre",
    procedimiento: ["Para comenzar; derretimos el chocolate a baño maría, mientras tanto, batimos la crema de leche hasta que tome firmeza. Una vez tengamos esto, los mezclamos añadiendo el chocolate con movimientos suaves. Antes de consumir, lo dejamos enfriar en la heladera por aprox. 1 hora. Finalmente, cortamos las frutillas y frambuesas y las agregamos a la mezcla, y así lo tenemos listo para consumir!"]
    },
    {
        nombre: "Sconnes de queso",
        ingredientes: ["harina", "aceite", "polvo de hornear", "sal", "orégano", "huevo", "leche", "queso"],
        cantidades: ["240g de harina", " 70ml de aceite", " 10g de polvo de hornear", " sal", " orégano a gusto", " 1 huevo", " 100ml de leche", " 100g de queso rallado"],
        dificultad: "Fácil",
        categoria: "Merienda",
        procedimiento: ["Inicia mezclando en un bowl el aceite, huevo y leche. A esto incorpórale el queso, sal y orégano. Una vez mezclado, cernir los ingredientes secos e incorporarlos a la preparación y amasar hasta obtener una masa tierna. En una mesada, estirarla hasta que quede de aprox. 3cm de alto y cortar en pequeños triángulos. Colócalos sobre una placa previamente aceitada y hornealos a 200°C por alrededor de 12 minutos (o hasta que se vean doraditos). Dejalos enfriar y listo!"]
    },
];

//Buscar recetas al tocar el boton
botonBuscar.addEventListener("click", function () {
    const ingredientesUsuario = buscador.value
        .toLowerCase()
        .split(",")
        .map(ingrediente => ingrediente.trim())
        .filter(ingrediente => ingrediente !== "");
    const recetasEncontradas = recetas.filter(receta =>
        ingredientesUsuario.every(ingrediente =>
            receta.ingredientes.includes(ingrediente)
        )
    );

    if (ingredientesUsuario.length === 0) {
        listaRecetas.innerHTML = "<p>Ingresá tus ingredientes para comenzar.</p>";
        return;
    }
    if (recetasEncontradas.length === 0) {
        listaRecetas.innerHTML = "<p>No se encontraron recetas disponibles para esos ingredientes.</p>";
        return;
    }
    listaRecetas.innerHTML = recetasEncontradas.map(receta =>`
        <div class="receta">
    <h3>${ receta.nombre } </h3>
    <p> Dificultad: ${ receta.dificultad } </p>
    <p> Categoría: ${ receta.categoria } </p>
    <p> Ingredientes: ${receta.ingredientes.join(", ") }</p>
    <p> Cantidades: ${ receta.cantidades } </p>
    <button onclick="verProcedimiento('${receta.nombre}')">
            </div>`
        ).join("");
});

const botonesCategoria = document.querySelectorAll(".categoria");
botonesCategoria.forEach(boton => {
    boton.addEventListener("click", function () {
        const categoriaSeleccionada = this.dataset.categoria;
        const recetasFiltradas = recetas.filter(receta =>
            receta.categoria.toLowerCase() === categoriaSeleccionada.toLowerCase()
        );
        listaRecetas.innerHTML = recetasFiltradas.map(receta => `
        <div class="receta">
        <h3>${receta.nombre}</h3>
        <p>Dificultad: ${receta.dificultad}</p>
        <p>Categoria: ${receta.categoria}</p>
        <p>Ingredientes: ${receta.ingredientes.join(", ")}</p>
        <p>Cantidades: ${receta.cantidades}</p>
        <p>Procedimiento: ${receta.procedimiento}</p>
        </div>
        ` ).join("");
    });
});