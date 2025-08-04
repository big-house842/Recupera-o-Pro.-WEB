function Choose() {
  const input = document.getElementById("correct"); //Pega o objeto taskInput
  const answer = input.value.trim(); //Pega o texto do objeto taskInput

  const answerList = document.getElementById("answerList"); //Lista de DIVS

  const answerElement = document.createElement("div"); //Cria uma DIV
  answerElement.className = "answers"; //Nome da div .task
  answerElement.innerHTML = `<span>${answer}</span>`; // Sout da task e botão que chama a função removeTask(${taskId})

  answerList.appendChild(answerElement); //Adiciona a DIV na lista
  input.value = "";
  saveTasks(); //Salva as tasks para não perder no F5
}


function saveTasks() {
  const ansew = [];
  document.querySelectorAll(".answers span:first-child").forEach((answers) => {
    ansew.push(answers.textContent); //SALVA A DIV TASK, se for fazer outro projeto, trocar isto
  });
  localStorage.setItem("ansew", JSON.stringify(answers));
}


function loadTasks() {
  const savedanswers = localStorage.getItem("answers");
  if (savedanswers) {
    const answers = JSON.parse(savedanswers);
    answers.forEach((taskText) => {
      // Recria a tarefa (simulando addTask mas sem alertas)
      const input = document.getElementById("correct"); //Pega o objeto taskInput
      const answer = input.value.trim(); //Pega o texto do objeto taskInput
    
      const answerList = document.getElementById("answerList"); //Lista de DIVS
    
      const answerElement = document.createElement("div"); //Cria uma DIV
      answerElement.className = "answers"; //Nome da div .task
      answerElement.innerHTML = `<span>${answer}</span>`; // Sout da task e botão que chama a função removeTask(${taskId})
    
      answerList.appendChild(answerElement); //Adiciona a DIV na lista
    });
  }
}
