document.addEventListener("DOMContentLoaded", () => {

    let rotacion = 0;

    const cantidadNumeros = 20;

    const items = [];

    for (let i = 1; i <= cantidadNumeros; i++) {
        items.push(i.toString());
    }

    const colores = [
        "#FFD700",
        "#00FF00",
        "#FF1493",
        "#1E90FF",
        "#FF9900",
        "#7CFC00",
        "#20D3E0",
        "#FF5A00",
        "#FF0000",
        "#8A2BE2",
        "#FFFFFF"
    ];

    function renderRuleta() {

        const ruleta = document.getElementById("ruleta");

        ruleta.innerHTML = "";

        const total = items.length;

        if (total === 0) return;
        let gradiente = "conic-gradient(";

        items.forEach((item, i) => {

            const inicio = (i / total) * 360;
            const final = ((i + 1) / total) * 360;

            const color = colores[i % colores.length];

            const borde = 1.0; 
            gradiente += `
            ${color} ${inicio}deg ${final - borde}deg,black ${final - borde}deg ${final}deg`;

            if (i < total - 1) {
                gradiente += ", ";
            }
        });

        gradiente += ")";

        ruleta.style.background = gradiente;

        
        items.forEach((item, i) => {

            const span = document.createElement("span");

            span.innerText = item;

            span.style.position = "absolute";
            span.style.left = "50%";
            span.style.top = "50%";

            span.style.fontSize = "18px";
            span.style.fontWeight = "bold";
            span.style.color = "white";
            span.style.textShadow = "2px 2px 4px black";
            span.style.fontFamily = "Ben10";

            
            span.style.width = "40px";
            span.style.textAlign = "center";

            
            const anguloPorItem = 360 / total;

            
            const angulo =
                (i * anguloPorItem) + (anguloPorItem / 2);

            
            const radio = 120;

            span.style.transform = `
                rotate(${angulo}deg)
                translate(${radio}px)
                rotate(-${angulo}deg)
            `;

            span.style.marginLeft = "-20px";
            span.style.marginTop = "-10px";

            ruleta.appendChild(span);
        });
    }

    

    function girar() {

    if (items.length === 0) return;

    const ruleta =
        document.getElementById("ruleta");

    const total = items.length;

    const anguloPorItem =
        360 / total;

    
    const giroRandom =
        Math.floor(Math.random() * 360);

    
    const vueltas = 1440;

    rotacion += vueltas + giroRandom;

    ruleta.style.transform =
        `rotate(${rotacion}deg)`;

    setTimeout(() => {

        
        let anguloFinal =
            rotacion % 360;

        
        const anguloFlecha = 180;

        
        let anguloSeleccionado =
            (anguloFlecha - anguloFinal + 360) % 360;

        
        const indice =
            Math.floor(
                anguloSeleccionado / anguloPorItem
            );

        const resultadoReal =
            items[indice];

        const lista =
            document.getElementById(
                "lista-resultados"
            );

        if (lista) {

            const li =
                document.createElement("li");

            li.innerText =
                resultadoReal;

            lista.prepend(li);
        }

    }, 3000);
}
   
    function reiniciar() {

    const lista =
        document.getElementById("lista-resultados");

    if (lista) {
        lista.innerHTML = "";
    }

    rotacion = 0;
    const ruleta = document.getElementById("ruleta");
    ruleta.style.transition = "none";
    ruleta.style.transform = "rotate(0deg)";
    void ruleta.offsetWidth;
    ruleta.style.transition = "transform 3s ease-out";
}

    
    function ordenar() {

        items.sort((a, b) =>
            Number(a) - Number(b)
        );

        renderRuleta();
    }

    function mezclar() {

        for (
            let i = items.length - 1;
            i > 0;
            i--
        ) {

            const j =
                Math.floor(
                    Math.random() * (i + 1)
                );

            [items[i], items[j]] =
                [items[j], items[i]];
        }

        renderRuleta();
    }

   
    document
        .getElementById("boton-girar")
        .addEventListener("click", girar);

    document
        .getElementById("boton-reiniciar")
        .addEventListener("click", reiniciar);

    document
        .getElementById("boton-ordenar")
        .addEventListener("click", ordenar);

    document
        .getElementById("boton-mezclar")
        .addEventListener("click", mezclar);

    
    renderRuleta();

});