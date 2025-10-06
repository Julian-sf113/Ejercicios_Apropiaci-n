//1. Declaramos variables
let contador, visitasAdicionales, visitasPerdidas;

//2. Definimos valores
contador = 100;
visitasAdicionales = 25;
visitasPerdidas = 10;

//3. Proceso del contador
contador = contador + visitasAdicionales; // Suma de visitas
contador = contador - visitasPerdidas;    // Resta por error
contador = contador * 2;                  // Duplicación de visitas

//4. Imprimimos resultado
alert("\nEl valor final del contador de visitas es: " + contador);
