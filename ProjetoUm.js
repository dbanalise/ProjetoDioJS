let heroi = [
   ["Batman", "Bruce Wayne", "10", "8", "9"],
   ["Superman", "Clark Kent", "10", "10", "8"],
   ["Mulher-Maravilha", "Diana Prince", "9", "7", "10"],
   ["He man", "Príncipe Adam", "9", "10", "10"],
];

let armaHeroi = [
   ["Arco e Flecha", 15],
   ["Escudo", 10],
   ["Laço da verdade", 12],
   ["Espada do poder", 20],
];

let armaEscolhidaHeroiUm = armaHeroi[1];
let armaEscolhidaUm = armaHeroi[1];

let heroiEscolhidoUm = heroi[1];
let poderDoHeroiUm =
   parseInt(heroiEscolhidoUm[2]) +
   parseInt(heroiEscolhidoUm[3]) +
   parseInt(heroiEscolhidoUm[4]);

// console.log("O herói é " + heroiEscolhidoUm[0] + " tem o poder de: " + poderDoHeroiUm);

let armaEscolhidaHeroiDois = armaHeroi[3];
let armaEscolhidaDois = armaHeroi[3];

let heroiEscolhidoDois = heroi[2];
let poderDoHeroiDois =
   parseInt(heroiEscolhidoDois[2]) +
   parseInt(heroiEscolhidoDois[3]) +
   parseInt(heroiEscolhidoDois[4]);

// console.log("O herói é " + heroiEscolhidoDois[0] + " tem o poder de: " + poderDoHeroiDois);

let acaoHerois = "cardTotal";

switch (acaoHerois) {
   case "desafio":
      console.log(
         "O desafio será entre " +
            heroiEscolhidoUm[0] +
            " e " +
            heroiEscolhidoDois[0]
      );
      console.log(
         heroiEscolhidoUm[0] +
            " escolheu a arma " +
            armaEscolhidaUm[0] +
            " e o " +
            heroiEscolhidoDois[0] +
            " escolheu a arma " +
            armaEscolhidaDois[0]
      );
      if (
         poderDoHeroiUm + parseInt(armaEscolhidaUm[1]) >
         poderDoHeroiDois + parseInt(armaEscolhidaDois[1])
      ) {
         console.log(
            "O herói " +
               heroiEscolhidoUm[0] +
               " venceu o desafio contra o " +
               heroiEscolhidoDois[0] +
               "!"
         );
      } else {
         console.log(
            "O herói " +
               heroiEscolhidoDois[0] +
               " venceu o desafio contra o " +
               heroiEscolhidoUm[0] +
               "!"
         );
      }
      break;
      case "cardHeroi":
            console.log("O heroi " + heroiEscolhidoUm[0] + " possui os Poder total de:... " + poderDoHeroiUm);
            console.log("O heroi " + heroiEscolhidoUm[0] + " e a arma " + armaEscolhidaUm[0] + " possuem juntos o poder de:.. " + (poderDoHeroiUm + parseInt(armaEscolhidaUm[1])));
            console.log("O heroi " + heroiEscolhidoDois[0] + " possui os Poder total de:... " + poderDoHeroiDois);
            console.log("O heroi " + heroiEscolhidoDois[0] + " e a arma " + armaEscolhidaDois[0] + " possuem juntos o poder de:.. " + (poderDoHeroiDois + parseInt(armaEscolhidaDois[1])));
      break;       
      case "nivelHeroi":
            let nivelHeroi = 0;
               for (let i = 0; i <= poderDoHeroiUm; i++) {
               nivelHeroi += 1;
               }
             
               if (nivelHeroi <= 10) {
                  console.log("Herói " + heroiEscolhidoUm[0] + " é nível FERRO");
               } else if (nivelHeroi <= 13) {
                  console.log("Herói " + heroiEscolhidoUm[0] + " é nível BRONZE");
               } else if (nivelHeroi <= 18) {
                  console.log("Herói " + heroiEscolhidoUm[0] + " é nível PRATA");
               } else if (nivelHeroi <= 25) {
                  console.log("Herói " + heroiEscolhidoUm[0] + " nível OURO");
               } else if (nivelHeroi <= 29) {
                  console.log("Herói " + heroiEscolhidoUm[0] + " é nível PLATINA");
               } else if (nivelHeroi <= 34) {
                  console.log("Herói " + heroiEscolhidoUm[0] + " é nível ASCENDENTE");
               } else if (nivelHeroi <= 40) {
                  console.log("Herói " + heroiEscolhidoUm[0] + " é nível IMORTAL");
               } else {
                  console.log("Herói " + heroiEscolhidoUm[0] + " é nível RADIANTE");
               }
      break;
       case "cardTotal":
      do {
         // Calcula os poderes somados às armas
         let totalHeroiUm = poderDoHeroiUm + parseInt(armaEscolhidaHeroiUm[1]);
         let totalHeroiDois = poderDoHeroiDois + parseInt(armaEscolhidaHeroiDois[1]);

         // Determina o nível do primeiro herói
         let nivelHeroiUm;
         if (totalHeroiUm <= 13) {
            nivelHeroiUm = "FERRO";
         } else if (totalHeroiUm <= 18) {
            nivelHeroiUm = "BRONZE";
         } else if (totalHeroiUm <= 25) {
            nivelHeroiUm = "PRATA";
         } else if (totalHeroiUm <= 29) {
            nivelHeroiUm = "OURO";
         } else if (totalHeroiUm <= 34) {
            nivelHeroiUm = "PLATINA";
         } else if (totalHeroiUm <= 40) {
            nivelHeroiUm = "ASCENDENTE";
         } else {
            nivelHeroiUm = "IMORTAL";
         }

         // Determina o nível do segundo herói
         let nivelHeroiDois;
         if (totalHeroiDois <= 13) {
            nivelHeroiDois = "FERRO";
         } else if (totalHeroiDois <= 18) {
            nivelHeroiDois = "BRONZE";
         } else if (totalHeroiDois <= 25) {
            nivelHeroiDois = "PRATA";
         } else if (totalHeroiDois <= 29) {
            nivelHeroiDois = "OURO";
         } else if (totalHeroiDois <= 34) {
            nivelHeroiDois = "PLATINA";
         } else if (totalHeroiDois <= 40) {
            nivelHeroiDois = "ASCENDENTE";
         } else {
            nivelHeroiDois = "IMORTAL";
         }

         // Exibe informações do primeiro herói
         console.log("Herói: " + heroiEscolhidoUm[0]);
         console.log("Força Total: " + poderDoHeroiUm);
         console.log("Força Total + Arma (" + armaEscolhidaHeroiUm[0] + "): " + totalHeroiUm);
         console.log("Nível: " + nivelHeroiUm);
         console.log("---------------------------------------------------");

         // Exibe informações do segundo herói
         console.log("Herói: " + heroiEscolhidoDois[0]);
         console.log("Força Total: " + poderDoHeroiDois);
         console.log("Força Total + Arma (" + armaEscolhidaHeroiDois[0] + "): " + totalHeroiDois);
         console.log("Nível: " + nivelHeroiDois);

      } while (false); // Executado uma única vez
      break;
   default:
      console.log("Ação desconhecida");
   }