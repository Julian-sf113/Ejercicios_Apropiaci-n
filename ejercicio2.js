let sumaNotas, nota1, nota2, nota3, promedio; //1. Declaramos variables

//2. Definimos valores
nota1 = prompt ("Ingrese su primera nota");
nota2 = prompt ("Ingrse su segunda nota");
nota3 = prompt ("Ingrese su tercera nota");

//3. Proceso del promedio
sumaNotas = (nota1 + nota2 + nota3 );
promedio = (sumaNotas / 3);

//4. Imprimimos resultado
alert ("\nEl promedio de las notas es: " + promedio);