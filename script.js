let numeros = [1, 2, 3];
numeros.push(4, 5); //adiciona item no final array
console.log(numeros);

let numerais = [1,2]
numeros.unshift(0); //adiciona no ínicio do array
console.log(numerais);

let nomes =["Carlos", "Ana", "Bruno"];
nomes.sort(); // organiza os elementos em ordem
console.log(nomes);

// 🏁 1. Criação da Lista Inicial de Participantes
let listaInscritos = []; // array vazio

// Adicionando participantes com push()
listaInscritos.push("João Silva", "Maria Santos", "Pedro Almeida");

// Exibindo o estado inicial da lista
console.log("Lista inicial de inscritos:", listaInscritos);

// Exibindo a quantidade de inscritos
console.log("Quantidade atual de inscritos:", listaInscritos.length);


// 🆕 2. Novas Inscrições

// Antes de adicionar "Ana Pereira"
console.log("\nAntes da nova inscrição (Ana Pereira):", listaInscritos);

// Adicionando "Ana Pereira" no final da lista
listaInscritos.push("Ana Pereira");

// Depois da adição
console.log("Depois da nova inscrição (Ana Pereira):", listaInscritos);


// Antes de adicionar o participante VIP "Carlos Mendes"
console.log("\nAntes da adição do participante VIP (Carlos Mendes):", listaInscritos);

// Adicionando "Carlos Mendes" no início da lista
listaInscritos.unshift("Carlos Mendes");

// Depois da adição
console.log("Depois da adição do participante VIP (Carlos Mendes):", listaInscritos);


// ⚙️ 3. Gerenciamento de Vagas

// Simulando a desistência do último participante (Pedro Almeida)
let removidoFinal = listaInscritos.pop();
console.log("\nParticipante removido (último da lista):", removidoFinal);
console.log("Lista após remoção do último inscrito:", listaInscritos);

// Removendo o primeiro inscrito (Carlos Mendes foi para lista especial)
let removidoInicio = listaInscritos.shift();
console.log("\nParticipante removido (primeiro da lista):", removidoInicio);
console.log("Lista após remover o primeiro inscrito:", listaInscritos);


// 🎲 4. Organização da Lista para o Sorteio

// Antes da ordenação
console.log("\nLista antes da ordenação alfabética:", listaInscritos);

// Ordenando a lista em ordem alfabética
listaInscritos.sort();

// Depois da ordenação
console.log("Lista em ordem alfabética (para o sorteio):", listaInscritos);
