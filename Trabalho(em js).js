//Sistema de Gerenciamento de uma Escola e Situação de Alunos

/*
Muita escola ainda anota nome de aluno, nota e situação em papel ou planilha solta, o que acaba gerando erros, perda de tempo na hora de procurar algo e gasto à toa.Por isso,criei esse sistema para ajudar a digitalizar essa rotina de um jeito simples,e eficiente.
Ele serve para quem cuida do dia a dia da turma ou da secretaria(como professores, coordenadores ou gestores) e precisa cadastrar alunos, lançar ou corrigir até três notas, tirar formandos ou desistentes e acompanhar quem está indo bem ou mal.
Com ele, dá para ver médias, conferir se o aluno passou, ficou de recuperação ou reprovou e puxar um resumo geral da turma quando precisar. A ideia é deixar o controle mais organizado e rápido do que depender de papelada.
*/

/*
Tipos de dados:
Nomes dos alunos (alunos): array de strings (let alunos = []), onde cada índice representa a posição de um estudante.
Notas dos alunos (notas): array dentro de um array,de números decimais (let notas = []), em que cada posição notas[i] guarda um array com até 3 notas numéricas (0 a 10) correspondentes ao aluno na posição i.
Menu (escolha): número inteiro (parseInt), usado para controlar a navegação no laço while e selecionar as funcionalidades (de 1 a 8, ou 0 para sair). 
Contadores: como soma na função calMedia(),quantidade de alunos aprovados,em recuperação e reprovados,maior e menor média,Soma das médias pra saber a média geral da escola e etc.
Cálculo de média: a função calMedia() calcula a média das notas.
*/

//Guilherme Santos Oliveira - 2622647

let alunos = [];//Nome dos alunos
let notas = [];//Notas,que são guardadas em um array dentro de um array

let escolha;//condição para começar o código

function cAluno(){//Cadastra um aluno,adicionando o ao Array
 let nome = prompt("\nDigite o nome do aluno:");//nome do aluno
  switch (nome){
    case ''://caso o nome esteja vazio
      console.log("\nNome inválido❌❌\n");
      break;
    default://caso contrário,essa parte executa
      alunos[alunos.length] = nome
      notas[notas.length] = [];
      console.log("\nAluno adicionado com sucesso na posição",alunos.length-1);
      console.log('')
      return alunos[alunos.length - 1];//vai retornar um novo aluno na posição final do array(ou inicial se for 0)
  }
}

function aCadastro(){//Altera o nome do aluno
  let i = parseInt(prompt("Digite a posição que deseja alterar: "))
  if(i>=0&&i<alunos.length){
    let nome = prompt("\nDigite um novo nome:\n");
    if(nome!=""){
      alunos[i] = nome;
      console.log("\nCadastro alterado com sucesso!\n")
    }else{
      console.log("\nNome inválido❌❌\n");
    } 
  }else{
    console.log("\nAluno inexistente\n");
  }
}
function reNotas(){//Registra uma nova nota
  let n = parseInt(prompt("Digite um espaço para colocar as notas: "));
  if(n>=0&&n<alunos.length){
    for(let i = 0;i<3;i++){
      let nota = parseFloat(prompt(`Digite a nota ${i+1}:`));
    if(nota>=0&&nota<=10){
      notas[n][i] = nota;
    }else{
      console.log("\nA nota tem que estar entre 0 e 10\n");
      break;
    }
  }
  }else{
    console.log("\nAluno inexistente nessa posição:",n,);
    }
  
}
function aNota(){//Altera a nota do aluno
  let n = parseInt(prompt("Digite a posição que deseja alterar: "))
  if(n>=0&&n<notas.length){
    for(let i = 0;i<3;i++){
      let nota = parseFloat(prompt(`Digite a nova nota ${i+1}:`));
    if(nota>=0&&nota<=10){
      notas[n][i] = nota;
    }else{
      console.log("\nA nota tem que estar entre 0 e 10\n");
      break;
      }
    }
    
  }else{
    console.log("\nNota inexistente nessa posição",n);
  }
  console.log('');
}
function rAluno(){//remove um alunoe nota,e refaz o array com uma ordem nova
  let r = parseInt(prompt("Digite a posição de um aluno e nota para remove-los:"));
  if(r>=0&&r<alunos.length){
    for(let i = r;i<alunos.length;i++){
      alunos[i] = alunos[i+1];
      notas[i] = notas[i+1];
    }
    alunos.length = alunos.length - 1;
    notas.length = notas.length - 1;
    console.log("\nAluno e notas removidos com sucesso!!\n");
    }else{
    console.log("\nAluno não encontrado\n");
    }
    return alunos;
  }

function coAluno(){//Confere a quantidade de alunos cadastrados,e suas notas e media respectiva.
  if(alunos.length==0){//caso o array "alunos" esteja vazio
      console.log("\nNão há alunos cadastrados.\n");
  }else{
  console.log("\nNº- Alunos - Notas - Media");
  for(let i = 0;i<alunos.length;i++){
  console.log(i,"-",alunos[i],'-',notas[i],'-',calMedia(notas[i]).toFixed(2));
    }
  console.log('')
  }
}

function calMedia(a){
  let soma = 0;
  for(let i = 0;i<a.length;i++){
    soma = soma + a[i]
  }
  let media = soma / a.length;
  return media;
}

function sit(){//verifica se o estudante foi aprovado,reprovado ou ficou em recuperação
  let n = parseInt(prompt("\nDigite a posição do aluno para verificar a situação:"));
  if(n>=0&&n<alunos.length){
    if (calMedia(notas[n])>=7&&calMedia(notas[n])<=10){
      console.log(`\nO(A) aluno(a) ${alunos[n]} está aprovado(a)!🥳🥳\n`)
    }else if(calMedia(notas[n])>=4&&calMedia(notas[n])<7){
      console.log(`\nO(A) aluno(a) ${alunos[n]} ficou em recuperação!😒😒\n`)
    }else if(calMedia(notas[n])>=0&&calMedia(notas[n])<4){
      console.log(`\nO(A) aluno(a) ${alunos[n]} está reprovado(a)😭😭\n!`)
    }else{
      console.log("Parabéns,eu não faço ideia de como você chegou aqui!🤣🤣")
    }
  }else{
    console.log("\nAluno não encontrado\n")
  }
}

function gerarRelat(alunos,notas) {//Gera relátorio com alunos aprovados,em recuperação e reprovados,alem de incluir o melhor e pior alunos juntamente das melhores e piores medias,além de uma média geral.
    let apro = 0;
    let recup = 0;
    let repro = 0;
    let somaMedias = 0;
    let maiorMedia = 0;
    let menorMedia = 10;
    let melhorAl;
    let piorAl;
  
  if(alunos.length!=0){
  for(let i = 0;i<alunos.length;i++){  
    somaMedias = somaMedias + calMedia(notas[i]);
    if(calMedia(notas[i])>=7 && calMedia(notas[i])<=10){
      apro++;
    }else if(calMedia(notas[i])>=4 && calMedia(notas[i])<7){
      recup++;
    }else{
      repro++;
    }
    if(calMedia(notas[i])>maiorMedia){//Saber qual a maior media e melhor aluno
      maiorMedia = calMedia(notas[i]);
      melhorAl = alunos[i];
    }if(calMedia(notas[i])<menorMedia){//Saber qual a menor media e pior aluno
      menorMedia = calMedia(notas[i]);
      piorAl = alunos[i];
    }
  }
    console.log("\n===== RELATÓRIO ESCOLAR =====");
    console.log("Total de alunos:",alunos.length,"\nAprovados:",apro);
    console.log("Recuperação:",recup,"\nReprovados:",repro);

    console.log("Média geral:",(somaMedias / alunos.length).toFixed(2));
    console.log("Melhor aluno:",melhorAl," - ",maiorMedia.toFixed(2));
    console.log("Pior aluno:",piorAl," - ",menorMedia.toFixed(2),"\n");
  }
  else{
    console.log("\nNão há alunos para fazer um relatório\n");
  }
}
  
while (escolha != 0){

    console.log("===== GERENCIAMENTO DA SITUAÇÃO DE ESTUDANTES =====");
    console.log("1 - Cadastrar aluno");
    console.log("2 - Alterar cadastro");
    console.log("3 - Registrar notas");
    console.log("4 - Alterar notas")
    console.log("5 - Remover aluno e notas");
    console.log("6 - Consultar alunos,notas e medias");
    console.log("7 - Consultar situação acadêmica");
    console.log("8 - Gerar relatório geral");
    console.log("0 - Sair");

    escolha = parseInt(prompt("Escolha uma opção: "));
escolha>=0&&escolha<9?true:console.log("\nOpção inválida❌❌\n");
  escolha == 1?cAluno():false;
    escolha == 2?aCadastro():false;
        escolha == 3?reNotas():false;
          escolha == 4?aNota():false;
            escolha == 5?rAluno():false;
              escolha == 6?coAluno():false
                escolha == 7?sit():false;
                  escolha == 8?gerarRelat(alunos,notas):false;            
}

/*
Sobre minhas dificuldades,não tive muitas,teve uma parte que eu criei um for que zerava as notas,e não sabia qual era o problema,então descobir que,quando um aluno fosse adicionado,um espaço pra nota também fosse adicionado.
Outro problema foi na função de gerar relátorio,já que como a função era maior
tive muitos problemas com erros minimos,nos quais tive que apagar essa parte várias vezes até funcionar.
E não conseguir atribuir a função calMedia() a uma variavel na função gerarRelat,por isso tive que reutiliza-lá desse jeito várias vezes.
*/