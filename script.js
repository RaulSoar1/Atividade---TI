let numeros = [1, 2, 3];
numeros.push(4, 5); //adiciona item no final array
console.log(numeros);

let numerais = [1,2]
numeros.unshift(0); //adiciona no ínicio do array
console.log(numerais);

let nomes =["Carlos", "Ana", "Bruno"];
nomes.sort(); // organiza os elementos em ordem
console.log(nomes);

// 🏁 1. Crie a Lista Inicial de Participantes
let listaInscritos = []; // array vazio

// Adicionando nomes com push()
listaInscritos.push("João Silva", "Maria Santos", "Pedro Almeida");

// Exibindo o estado atual da lista
console.log("Lista inicial de inscritos:", listaInscritos);

// Exibindo a quantidade de inscritos
console.log("Quantidade de inscritos:", listaInscritos.length);


// 🆕 2. Novas Inscrições

// Antes da nova inscrição
console.log("\nAntes da nova inscrição (Ana Pereira):", listaInscritos);

// Adicionando Ana Pereira no final da lista
listaInscritos.push("Ana Pereira");

// Depois da nova inscrição
console.log("Depois da nova inscrição (Ana Pereira):", listaInscritos);


// Adicionando participante VIP no início
console.log("\nAntes da adição do participante VIP (Carlos Mendes):", listaInscritos);

listaInscritos.unshift("Carlos Mendes");

console.log("Depois da adição do participante VIP (Carlos Mendes):", listaInscritos);


// ⚙️ 3. Gerenciamento de Vagas

// Removendo o último inscrito (simulando a desistência de Pedro Almeida)
let removidoFinal = listaInscritos.pop();
console.log("\nParticipante removido (último da lista):", removidoFinal);
console.log("Lista após remoção do último inscrito:", listaInscritos);

// Removendo o primeiro inscrito (Carlos Mendes foi para lista especial)
let removidoInicio = listaInscritos.shift();
console.log("\nParticipante removido (primeiro da lista):", removidoInicio);
console.log("Lista final de inscritos:", listaInscritos);
