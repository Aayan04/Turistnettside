
<style> 
	body {
    margin: 0;
    background-color: whitesmoke;
  }
.navbar {
    width: 100%;
    display: block;
    transition: top 0.3s;
    background-color: rgba(0, 128, 128, 0.473);
    height: 70px;
	
  } 
  .navbar a {
    float: left;
    display: block;
    color: white;
    text-align: center;
    padding: 16px;
    text-decoration: none;
    font-size: 20px;
    border-bottom: grey;
    font-family:'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;
    list-style: none;
    display: inline-block;
    position: relative;
    
    
  }
  
  .navbar a::after {
    content: "";
    height: 3px;
    width: 0;
    background: whitesmoke;
    position: absolute;
    left: 0;
    bottom: -10px;
    transition: 0.5s;
  }
  .navbar a:hover::after {
    width: 100%;
  }
  
  
  #marginboks {
    float: left;
    height: 20px;
    width: 27%;
	
  }
  
  .toppboks {
	  width: 100%;
	  height: 350px;
	 margin-top: 50px;
  }
  .hotellbooking {
	  color: teal;
	  font-family: fantasy;
	  
	  
  }
  .logobilde {
	  margin-left: -10px;
  }
  .tekstboks {
	  width: 35%;
	  height: 125%;
	  float: left;
	  text-align: center ;
      display: flex;
      justify-content: center;
      align-content: center;
      flex-direction: column;
	  margin-left: 80px;

  }

  .bildeboks {
	  width: 40%;
	  height: 110%;
	  float: right;
	  padding: 10px;
	  margin-right: 50px;
	  border-radius: 40px;
	  margin-bottom: -30px;
	  
  }

  img {
	  border-radius: 40px;
	  
  }

  #tekst {
	text-align: center ;
  display: flex;
  justify-content: center;
  align-content: center;
  flex-direction: column;
  color: teal;
	  font-family: fantasy;
	  font-size: 19px;
  }
  .margin {

  content: "";
  height: 3px;
  width: 45%;
  background: teal;
  transition: 0.5s;
  background-color: teal;
  margin: auto;
  margin-top: 140px;
}
.margin2 {

content: "";
height: 3px;
width: 70%;
background: teal;
transition: 0.5s;
background-color: teal;
margin: auto;
margin-top: 120px;
}
  .hotellrom {
	  width: 65%;
	  height: 700px;
	  margin: auto;
	  margin-top: 100px;
  }
 
  .bildeboks1 {
	  width: 100%;
	  height: 60%;	 
	  margin: auto;
	  
  }
 
 
  .suiteboks1 {
	  width: 100%;
	  height: 50%;
	 margin-top: 130px;
	 text-align: center;
	 
	  
  }
  .romtittel {
	  font-size: 29px;
	  font-family: fantasy;
	  color: teal;
	  float: left;
	  margin-top: -70px;
	  text-align: center;  
	  width: 100%;
	  
  }
  .rombeskrivelse {
	  font-size: 19px;
	  font-family: fantasy;
	  text-align: center;
	  line-height: 38px;	  
  }
  .marginboks3 {
	  height: 300px;
  }
  .book {
	  width: 100%;
	  height: 350px;
	  margin-top: 125px;
  }
  :global(.bookrom) {
	  width: 50%;
	  height: 100%;
	  float: left;
	  
  }
  :global(.fasiliteter) {
	  width: 49%;
	  height: 100%;
	  float: left;
	  
	  border-left: 2.5px solid rgb(0, 128, 128);
	  
  }
  .plass1 {
	  width: 50%;
	  height: 100%;
	  float:left
  }
  .tittel {
	  text-align: center;
	  font-family: fantasy;
	  font-size: 28px;
	  color: teal;
	  margin-left: -40px;
	  
  }
  .liste {
	  font-family: fantasy;
	  font-size: 19.5px;
	  line-height: 44px;
	  
  }



  .slidershow {
    width: 40%;
    height: 5%;
    float: left;
   
}
.slidershow {
            border-radius: 170px;
        }
        .slidershow:hover {
            border-radius: 0px;
            transition: 0.5s;
        }
        .slidershow {
            width: 790px;
            height: 550px;
            overflow: hidden;
			margin-top: 20px;
			
        }
        .middle {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%,50%);
        }
        .navigation2 {
            position: absolute;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
        }
        .bar2 {
            width: 50px;
            height: 10px;
            border: 2px solid#fff;
            margin: 6px;
            cursor:pointer;
            transition: 0.4s;
        }
        .bar2:hover {
            background: #fff
        }
        input[name="r"] {
            position: absolute;
            visibility: hidden;
        }
        .slides {
            width: 300%;
            height: 100%;
            display: flex;
        }
        .slide {
            width: 33.617%;
            transition: 0.6s;
        }
        .slide img{
            width: 100%;
            height: 100%;
        }
        #r1:checked ~ .s1 {
            margin-left: 0;
        }
        #r2:checked ~ .s1 {
            margin-left: -34%;
        }
        #r3:checked ~ .s1 {
            margin-left: -67%;
        }
		.marginboks10 {
			height: 100px;
		}
		.deluxe {margin-left: 120px;}

    :global(.booktittel) {
			font-family: fantasy;
			color: teal;
			text-align: center;
		}
		:global(.booking) {
			color: teal;
			font-family: fantasy;
		}


</style>

<script>
	import BookingForm from './components/BookingForm.svelte';
</script>


<div class="navbar">
	<a href="Hovednettside.html"><img class="logobilde" src="logo-kopi.png" alt="" width="90px"></a>
	<div id="marginboks"></div>     
	<a href="attraksjoner.html">Attraksjoner</a>
	<a href="hotell.html">Hotell</a>
	<a href="restauranter.html">Restauranter</a>
	<a href="http://localhost:53702" target="blank" >Book nå</a>
</div>

<div class="toppboks">
	<div class="tekstboks"><h1 class="hotellbooking">Book hos Islamabad Serena Hotell</h1><br><p id="tekst">Book rom hos et av våre omtalte hoteller gjennom vår nettside!</p></div>
	<div class="bildeboks"><img class="serena" src="serena1-kopi.jpeg" alt="" width="99%" height="385px"></div>
</div>


<div class="margin"></div>
<div class="marginboks10"></div>



<div class="hotellrom">
	<div class="bildeboks1"><div class="slidershow">
		<div class="slidershow middle">
			<div class="slides">
				<input type="radio" name="r" id="r1" checked>
				<input type="radio" name="r" id="r2">
				<input type="radio" name="r" id="r3">
				<div class="slide s1">
					<img src="booksuite.jpeg" alt="">
				</div>
				<div class="slide">
					<img src="booksuite1.jpeg" alt="">
				</div>
				<div class="slide">
					<img src="booksuite2.jpeg" alt="">
				</div>
			</div>
			<div class="navigation2">
				<label for="r1" class="bar2"></label>
				<label for="r2" class="bar2"></label>
				<label for="r3" class="bar2"></label>
		</div>
		</div>
	</div>
</div>
	<div class="suiteboks1"><h2 class="romtittel">Presidential Suite</h2> <p class="rombeskrivelse">De palassaktige presidentsuitene gir deg en privat enklave som omfatter imponerende 196 kvadratmeter. Denne imponerende gjesteboligen tilbyr deg selve symbolet på personlig service, og den fullt møblerte utendørsterrassen har en perfekt beliggenhet for å gi en fantastisk vakker utsikt over de prisbelønte hagene. Det overdådige interiøret i suiten kombinerer spesiallagde møbler, arabiskmønstre i marmor og autentisk treverk, sannelig et sofistikert miljø som gjenspeiler den rike kulturen i Pakistan.</p>
		</div>
</div>
<div class="margin2"></div>
<div class="book">
	<BookingForm roomType="suite" />
	<div class="fasiliteter">
		<h2 class="tittel">Fasiliteter</h2>
		<div class="plass1">
		<ul class="liste">
			<li>196 kvadratmeter soverom</li>
			<li>Separat sove- og spisestue</li>
			<li>Klesvask og renseri</li>
			<li>Lokal/landsdekkende telefon</li>
			<li>24/7 tilgjengelig butler</li>
		</ul>
	</div>
	<div class="plass1">
		<ul class="liste">
			<li>Gratis høyhastighets Wi-Fi</li>
			<li>Minibar (kun alkoholfri drikke)</li>
			<li>Daglig lokalavis</li>
			<li>Bruk av svømmebasseng</li>
			<li>24/7 rom-service</li>
		</ul>
	</div>
	</div>
</div>


<div class="marginboks3"></div>


<div class="hotellrom">
	<div class="bildeboks1">
		<img  class="deluxe" src="deluxerom.jpeg" alt="" width="680px" height="430px">
	</div>
	<div class="suiteboks1"><h2 class="romtittel">Deluxe Rom</h2> <p class="rombeskrivelse">Gå inn i en oase av stillhet og ro i Deluxe-rommet, med utsikt over hotellets vakre anlagte hager og utover til byen. Du kan velge mellom en komfortabel king-size seng eller 2 enkeltsenger. Med et skrivebord, safe og et stort bad med luksuriøse badeprodukter, sikrer dette rommet et virkelig avslappende opphold. Røykfrie rom er også tilgjengelig etter avtale og tilgjengelighet.</p></div>
		</div>
		<div class="margin2"></div>
<div class="book">
	<BookingForm roomType="deluxe" />
	<div class="fasiliteter">
		<h2 class="tittel">Fasiliteter</h2>
		<div class="plass1">
		<ul class="liste">
			<li>Velkomstdrikke ved ankomst</li>
			<li>Daglig fruktkurve</li>
			<li>Strykejern og brett på rommet</li>
			<li>Bankboks</li>
			<li>Gratis frokostbuffé</li>
		</ul>
	</div>
	<div class="plass1">
		<ul class="liste">
			<li>Gratis høyhastighets Wi-Fi</li>
			<li>Minibar (kun alkoholfri drikke)</li>
			<li>Daglig lokalavis</li>
			<li>TV med internasjonale kanaler</li>
			<li>24/7 rom-service</li>
		</ul>
	</div>
	</div>
</div>





