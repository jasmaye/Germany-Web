let idioma = localStorage.getItem("idioma") || "es";
let autoSlideInterval;

document.addEventListener("DOMContentLoaded", function () {
aplicarIdioma();
iniciarMenuDesplegable();
iniciarSlider();
mostrarSaludoDinámico();

const btnIdioma = document.getElementById("btn-idioma");
if (btnIdioma) {
    btnIdioma.addEventListener("click", cambiarIdioma);
}

});

function cambiarIdioma(){
    idioma = idioma === "es" ? "en" : "es";
    localStorage.setItem("idioma", idioma);
    aplicarIdioma();
    mostrarSaludoDinámico();

}

function iniciarMenuDesplegable() {
 const dropdown = document.getElementById("dropdown-menu");
 const submenu = document.getElementById("submenu");

 if (dropdown && submenu) {
    dropdown.addEventListener("mouseover", () => submenu.style.display = "block");
    dropdown.addEventListener("mouseout", () => submenu.style.display = "none");
  }

}

function iniciarSlider () {
    const slides = document.querySelectorAll(".slide");
    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");

    if (slides.length === 0) return;

    let currentIndex = 0;
    if (autoSlideInterval) clearInterval(autoSlideInterval);

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === index);
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    }

    autoSlideInterval = setInterval(nextSlide, 5000);

    if (nextBtn) {
        nextBtn.onclick = () => {
            clearInterval(autoSlideInterval);
            nextSlide();
            autoSlideInterval = setInterval(nextSlide, 5000);
        };
    }

    if (prevBtn) {
        prevBtn.onclick = () => {
            clearInterval(autoSlideInterval);
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            showSlide(currentIndex);
            autoSlideInterval = setInterval(nextSlide, 5000);
        };
    }
}

function mostrarSaludoDinámico() {
    const textoSaludo = document.getElementById("texto-saludo");
    if (!textoSaludo) return;

    const hora = new Date().getHours();
    let saludo = "";

    if (hora >= 6 && hora < 12) {
        saludo = idioma === "es" 
        ? "¡Buen día! Disfruta el Oktoberfest " 
        : "Good morning! Enjoy Oktoberfest";
    } else if (hora >= 12 && hora < 18) {
        saludo = idioma === "es" 
        ? "¡Buena tarde! Bienvenido a la fiesta" 
        : "Good afternoon! Welcome to the party";
    } else {
        saludo = idioma === "es" 
        ? "¡Buenas noches! Prosit!" 
        : "Good evening! Prosit!";
     }

     textoSaludo.innerText = saludo;

}

function aplicarIdioma() {
    const btnIdioma = document.getElementById("btn-idioma");
    if (btnIdioma) {
        btnIdioma.innerText = idioma === "es" ? "English" : "Español";
    }

    const elementos = {
        "titulo": ["Oktoberfest", "Oktoberfest"],
        "subtitulo": ["Tradiciones Bávaras de Alemania", "Bavarian Traditions of Germany"],
        "menu-inicio": ["Inicio", "Home"],
        "menu-tradiciones": ["Tradiciones ▾", "Traditions ▾"],
        "menu-historia": ["Historia", "History"],
        "seccion-titulo": ["Celebración cultural a nivel mundial", "Worldwide Cultural Celebration"],
        "historia-titulo": ["Origen del Oktoberfest", "Origin of Oktoberfest"],
        "vestimenta-titulo": ["Vestimenta Tradicional", "Traditional Clothing"],
        "musica-titulo": ["Música Bávara", "Bavarian Music"],
        "gastronomia-titulo": ["Gastronomía", "Gastronomy"],
        "cervecerias-titulo": ["Cervecerías Tradicionales", "Traditional Breweries"]
    };

    for (let id in elementos) {
        let el = document.getElementById(id);
        if (el)
             el.innerText = idioma === "es" ? elementos[id][0] : elementos[id][1];
      }



    //munich 

    const munichTit = document.getElementById("munich-titulo");
    const munichTxt = document.getElementById("munich-texto");
     if (munichTit) munichTit.innerText = idioma === "es" ? "La ciudad de munich" : "The city of Munich";
    if (munichTxt) {
        munichTxt.innerText = idioma ==="es" 
        ? "El festival se celebra en la ciudad de munich, en Alemania. Múnich es una ciudad con una rica historia y un paisaje urbano lleno de monumentos destacados. Uno de los símbolos más importantes de la ciudad es Frauenkirche, una catedral gótica construida en el siglo XV que destaca por sus dos torres gemelas visibles desde casi toda la ciudad. La Frauenkirche, también conocida como la Catedral de Nuestra Señora (Cathedral Of Our Dear Lady), fue construida con ladrillos debido a la falta de canteras cercanas, y su estructura se completó alrededor de 1488. Durante largos periodos, incluso se colocaron cañones en sus torres para defender la ciudad, y tras sufrir daños en la Segunda Guerra Mundial fue reconstruida entre 1948 y 1955. Las torres de la iglesia han sido tan importantes para el carácter de la ciudad que, en 2004, los habitantes votaron para que ningún edificio nuevo en Múnich pudiera superar su altura (98,57 m), lo que mantiene la Frauenkirche como referencia visual en el skyline de la ciudad. Además de su valor arquitectónico e histórico, la Frauenkirche está rodeada por leyendas, incluida la tradición de la llamada “huella del diablo” en su entrada, que forma parte del folclore local." 
        : "The festival is celebrated in the city of Munich, Germany Munich is a city with a rich history and a cityscape filled with prominent monuments. One of the city's most important symbols is the Frauenkirche, a Gothic cathedral built in the 15th century, distinguished by its twin towers visible from almost anywhere in the city. The Frauenkirche, also known as the Cathedral of Our Lady, was built of brick due to a lack of nearby quarries, and its structure was completed around 1488. For long periods, cannons were even placed in its towers to defend the city, and after suffering damage in World War II, it was rebuilt between 1948 and 1955. The church towers have been so important to the city's character that, in 2004, residents voted to ensure that no new building in Munich could exceed their height (98.57 m), thus maintaining the Frauenkirche as a visual landmark on the city's skyline. Besides its architectural and historical value, the Frauenkirche is surrounded by legends, including the tradition of the so-called devil's footprint at its entrance, which is part of local folklore."
    }


    //Index

    const seccionTit = document.getElementById("seccion-titulo");
    if (seccionTit) {
        seccionTit.innerText = idioma === "es" ? "Celebración cultural a nivel mundial" : "Worldwide Cultural Celebration";
    }

    const seccionTxt = document.getElementById("seccion-texto");
    if (seccionTxt) {
        seccionTxt.innerText = idioma === "es"
         ? "El festival se originó en la boda del príncipe heredero de Baviera, con la princesa Teresa de Sachsen-Hildburghausen, el 12 de octubre de 1810, este festival finalizó cinco días después con una carrera de caballos en Theresienwiese. En 1818 se pusieron puestos en los cuales se servían comida y bebidas. En 1850 se inaguró la Estatua de Baviera y desde entonces vela por el festival. El Oktoberfest destaca por su concepto de Gemütlichkeit (calidez y amabilidad), creando un ambiente de comunidad y unión entre personas de todo el mundo a través de la comida típica, la música y la bebida." 
         : "The festival originated from the wedding of the Crown Prince of Bavaria, with Princess Therese of Sachsen-Hildburghausen, on October 12, 1810, this festival ended five days later with a horse race in Theresienwiese. In 1818 stalls were set up in which food and drinks were served. In 1850 the Statue of Bavaria was inaugurated and since then it has watched over the festival. Oktoberfest stands out for its concept of Gemütlichkeit (warmth and friendliness), creating an atmosphere of community and unity among people from all over the world through typical food, music and drink.";
    }

    //Historia

    const historiaTit = document.getElementById("historia-titulo");
    if (historiaTit) {
        historiaTit.innerText = idioma === "es" ? "Origen del Oktoberfest" : "Origin of Oktoberfest";
    }

    const historiaTxt = document.getElementById("historia-texto");
    if (historiaTxt) {
       historiaTxt.innerText = idioma === "es" 
        ? "El Oktoberfest es el festival folclórico más grande del mundo y se celebra cada año en la ciudad de Múnich, Alemania. Su origen se remonta al 12 de octubre de 1810, cuando se organizó una gran carrera de caballos para celebrar la boda del príncipe Luis de Baviera con la princesa Teresa de Sajonia-Hildburghausen. La celebración tuvo lugar en un prado a las afueras de la ciudad, que fue nombrado Theresienwiese en honor a la princesa Teresa. Este lugar, conocido hoy como “la Wiesn”, sigue siendo el recinto oficial del festival. Debido al gran éxito del evento, los ciudadanos decidieron repetir la celebración al año siguiente, convirtiéndola en una tradición anual. Con el tiempo, se añadieron puestos de comida, atracciones, carruseles y carpas de cerveza. A finales del siglo XIX, las grandes cervecerías de Múnich comenzaron a construir enormes carpas donde se servía cerveza acompañada de música bávara. Así fue como el Oktoberfest se transformó en la gran fiesta de la cerveza que conocemos hoy. Durante el siglo XX, el festival fue cancelado en varias ocasiones debido a guerras y crisis económicas. Sin embargo, logró consolidarse como una tradición cultural alemana de gran importancia. Desde 1950, el alcalde de Múnich inaugura oficialmente el festival abriendo el primer barril de cerveza con la famosa frase “O’zapft is!” (¡Ya está abierto!).Hoy en día, el Oktoberfest recibe aproximadamente seis millones de visitantes cada año y es un símbolo mundial de la cultura bávara."
        : "Oktoberfest is the world's largest folk festival and is held annually in Munich, Germany. Its origins date back to October 12, 1810, when a grand horse race was organized to celebrate the wedding of Prince Ludwig of Bavaria (later King Ludwig I) to Princess Therese of Saxe-Hildburghausen. The celebration took place in a meadow outside the city, which was named Theresienwiese in honor of Princess Therese. This place, known today as the Wiesn, remains the official festival grounds.Due to the event's great success, the citizens decided to repeat the celebration the following year, making it an annual tradition. Over time, food stalls, rides, carousels, and beer tents were added. At the end of the 19th century, Munich's large breweries began constructing enormous tents where beer was served accompanied by Bavarian music. This is how Oktoberfest transformed into the great beer festival we know today. During the 20th century, the festival was canceled several times due to wars and economic crises. However, it managed to establish itself as a major German cultural tradition. Since 1950, the mayor of Munich has officially opened the festival by tapping the first keg of beer with the famous phrase “O’zapft is!” (It’s tapped!). Today, Oktoberfest receives approximately six million visitors each year and is a global symbol of Bavarian culture.";
    }

// Tradiciones

   const vestTit = document.getElementById("vestimenta-titulo");
   const vestTxt = document.getElementById("vestimenta-texto");
    if (vestTit && vestTxt) {
        vestTit.innerText = idioma === "es" ? "Vestimenta Tradicional" : "Traditional Clothing";
        vestTxt.innerText = idioma === "es" 
        ? "La vestimenta tradicional bávara, conocida como Tracht, es una parte esencial del Oktoberfest y refleja la identidad cultural de Baviera. Las mujeres suelen vestir dirndl, mientras que los hombres usan lederhosen, prendas que representan siglos de tradición, artesanía y patrimonio regional. El dirndl incluye un delantal cuyo lazo tiene un significado especial: A la izquierda indica que la persona está soltera. A la derecha significa que está casada o en pareja. En el centro representa virginidad. En la parte trasera indica viudez o que es camarera.Las prendas auténticas están elaboradas con materiales tradicionales como lana y cuero, y pueden comprarse o alquilarse en la ciudad de Múnich, especialmente durante el festival." 
        : "Traditional Bavarian dress, known as Tracht, is an essential part of Oktoberfest and reflects Bavaria's cultural identity. Women typically wear dirndls, while men wear lederhosen, garments that represent centuries of tradition, craftsmanship, and regional heritage. The dirndl includes an apron whose tie has a special meaning: On the left, it indicates that the person is single. On the right, it means they are married or in a relationship. In the center, it represents virginity. On the back, it indicates widowhood or that the wearer is a waitress. Authentic garments are made from traditional materials such as wool and leather and can be bought or rented in Munich, especially during the festival.";
    }
    

    const musTit = document.getElementById("musica-titulo");
    const musTxt = document.getElementById("musica-texto");
    if (musTit && musTxt) {
        musTit.innerText = idioma === "es" ? "Música Bávara" : "Bavarian Music";
        musTxt.innerText = idioma === "es" 
        ? "La música en el Oktoberfest es una parte esencial de la experiencia festiva y contribuye a su ambiente inolvidable. Dentro de las grandes carpas se escuchan tanto música tradicional bávara como éxitos populares modernos que invitan a cantar, bailar y brindar juntos.  Uno de los elementos más emblemáticos de la fiesta es el tradicional “Ein Prosit der Gemütlichkeit”, un brindis musical que se interpreta varias veces por hora para unir a todos los asistentes en un gesto de camaradería y celebración.  Además de las marchas y melodías tradicionales bávaras, las bandas también tocan canciones populares alemanas como “Skandal im Sperrbezirk”, “Cordula Grün” o “Hulapalu”, así como temas internacionales que han sido adoptados por el público, como “Sweet Caroline” o “Country Roads”, haciendo que cada carpa se convierta en un gran coro al aire libre.  La mezcla de música folklórica, oompah tradicional y éxitos de fiesta crea una atmósfera vibrante y participativa en la que la música no solo se escucha, sino que se vive y se comparte con todos los visitantes del Oktoberfest." 
        : "Music at Oktoberfest is an essential part of the festive experience and contributes to its unforgettable atmosphere. Inside the large tents, you'll hear both traditional Bavarian music and modern popular hits that invite you to sing, dance, and toast together. One of the most iconic elements of the festival is the traditional Ein Prosit der Gemütlichkeit (Cheers to Conviviality), a musical toast performed several times an hour to unite all attendees in a gesture of camaraderie and celebration. In addition to traditional Bavarian marches and melodies, the bands also play popular German songs like Skandal im Sperrbezirk, Cordula Grün, and Hulapalu, as well as international hits that have become crowd favorites, such as Sweet Caroline and Country Roads, transforming each tent into a giant open-air choir. The mix of folk music, traditional oompah, and party hits creates a vibrant and participatory atmosphere where the music is not only heard, but experienced and shared with all Oktoberfest visitors."; 
    }

    const gastroTit = document.getElementById("gastronomia-titulo");
    const gastroTxt= document.getElementById("gastronomia-texto");
    if (gastroTit && gastroTxt) {
      gastroTit.innerText = idioma === "es" ? "Gastronomia" : "Gastronomy";
      gastroTxt.innerText = idioma === "es" 
        ? "La cocina bávara es una parte esencial de la experiencia del Oktoberfest y refleja la tradición culinaria de Múnich y su región. En las tabernas y puestos del festival se pueden encontrar platos contundentes y sabrosos, típicos de la gastronomía local, como asado de cerdo con salsa y knödel (bolas de masa de patata), salchichas blancas conocidas como Weisswurst, y una gran variedad de guarniciones tradicionales como chucrut y pan crujiente.  Además de estos platos clásicos, la comida bávara también destaca por su ambiente acogedor: las tabernas tradicionales con bancos de madera invitan a compartir comidas y conversaciones, lo que refleja la hospitalidad bávara.  En muchos lugares también se puede disfrutar de platos especiales como queso Obatzda (una crema de queso típico), pollo asado (Grillhendl), ensaladas de patata y otras especialidades típicas, todas acompañadas por la cerveza local." 
        : "Bavarian cuisine is an essential part of the Oktoberfest experience and reflects the culinary traditions of Munich and the surrounding region. Hearty and flavorful dishes typical of the local gastronomy can be found in the festival's taverns and stalls, such as roast pork with gravy and knödel (potato dumplings), white sausages known as Weisswurst, and a wide variety of traditional side dishes like sauerkraut and crusty bread. In addition to these classic dishes, Bavarian food is also known for its welcoming atmosphere: traditional taverns with wooden benches encourage sharing meals and conversation, reflecting Bavarian hospitality. Many places also offer specialty dishes such as Obatzda (a typical cheese spread), grilled chicken (Grillhendl), potato salad, and other local specialties, all accompanied by local beer.";
    }

    const cervTit = document.getElementById("cervecerias-titulo");
    const cervTxt = document.getElementById("cervecerias-texto");
    if (cervTit && cervTxt) {
        cervTit.innerText = idioma === "es" ? "Cerveceria Tradicional" : "Traditional Breweries";
        cervTxt.innerText = idioma === "es" 
        ? "Durante el festival, lo que preserva la tradición cervecera local. Las seis cervecerías oficiales. Las únicas cervecerías autorizadas a servir cerveza en las carpas del Oktoberfest son las seis grandes tradicionales bávaras. Cada una elabora su propia cerveza especialmente para el festival bajo estrictas normas históricas: Augustiner-Bräu, Hofbräu München, Löwenbräu, Spaten, Hacker-Pschorr, Paulaner. Estas cervecerías producen cervezas según el Reinheitsgebot, la ley de pureza alemana de 1516, que establece que solo se puede usar agua, malta, lúpulo y levadura en la elaboración.  El estilo tradicional: La cerveza servida en Oktoberfest es típicamente de estilo Märzen o Festbier, una lager especial más fuerte y con sabor maltoso que se desarrolla con métodos tradicionales de fermentación y maduración lenta durante el año. Servicio y presentación: Cada cerveza se sirve en un cubo de un litro llamado “Maßkrug”, una jarra robusta de vidrio tradicional del festival. Mantener el equilibrio al servir y transportar varias al mismo tiempo es parte de la experiencia. Alternativas. Además de las cervezas tradicionales, también se ofrecen bebidas sin alcohol como mezclas de refrescos (Spezi), Apfelschorle (jugo de manzana con agua con gas) y cervezas sin alcohol, para quienes prefieren opciones más ligeras." 
        : "During the festival, the local brewing tradition is preserved. The six official breweries. The only breweries authorized to serve beer in the Oktoberfest tents are the six large traditional Bavarian breweries. Each brews its own beer especially for the festival under strict historical standards: Augustiner-Bräu, Hofbräu München, Löwenbräu, Spaten, Hacker-Pschorr, and Paulaner. These breweries produce beers according to the Reinheitsgebot, the German Purity Law of 1516, which stipulates that only water, malt, hops, and yeast can be used in brewing. The traditional style: The beer served at Oktoberfest is typically Märzen or Festbier, a special, stronger, and maltier lager that is developed using traditional fermentation methods and slow maturation throughout the year. Serving and presentation: Each beer is served in a one-liter bucket called a Maßkrug, a sturdy glass mug traditional to the festival. Maintaining balance while pouring and carrying several at once is part of the experience. Alternatives: In addition to traditional beers, non-alcoholic beverages such as soft drinks (Spezi), Apfelschorle (apple juice with sparkling water), and non-alcoholic beers are also available for those who prefer lighter options.";
    }

    const cardHistTit = document.getElementById("card-historia-titulo");
    const cardHistDesc = document.getElementById("card-historia-desc");

    if (cardHistTit && cardHistDesc) {
        cardHistTit.innerText = idioma === "es" ? "Historia" : "History";
        cardHistDesc.innerText = idioma === "es" ? "Descubre el origen real del festival desde 1810." : "Discover the real origin of the festival since 1810.";
    
    }

    const cardTradTit = document.getElementById("card-trad-titulo");
    const cardTradDesc = document.getElementById("card-trad-desc");
     if (cardTradTit && cardTradDesc) {
        cardTradTit.innerText = idioma === "es" ? "Tradiciones" : "Traditions";
        cardTradDesc.innerText = idioma === "es" ? "Trajes típicos música y cervecerias." : "traditional costumes, music and breweries.";
    }

    const cardGastroTit = document.getElementById("card-gastro-titulo");
    const cardGastroDesc = document.getElementById("card-gastro-desc");
     if (cardGastroTit && cardGastroDesc) {
       cardGastroTit.innerText = idioma === "es" ? "Gastronomía" : "Gastronomy";
        cardGastroDesc.innerText = idioma === "es" ? "Deléitate de los platos típicos del festival" : "Enjoy the typical dishes of the festival.";
    
    }

    const subVest = document.getElementById("sub-vestimenta");
    const subMus = document.getElementById("sub-musica");
    const subGas = document.getElementById("sub-gastro");
    const subCer = document.getElementById("sub-cerve");

    if (subVest) subVest.innerText = idioma === "es" ? "Vestimenta" : "Clothing";
    if (subMus) subMus.innerText = idioma === "es" ? "Música" : "Music";
    if (subGas) subGas.innerText = idioma === "es" ? "Gastronomía" : "Gastronomy";
    if (subCer) subCer.innerText = idioma === "es" ? "Cervecerías" : "Breweries";

    const footerTxt = document.querySelector("footer p");
    if (footerTxt) {
        footerTxt.innerText = idioma === "es"
        ? "Sitio informativo sobre el Oktoberfest y Tradiciones Bávaras 2026" 
            : "Informative site about Oktoberfest and Bavarian Traditions 2026";
    }
}
