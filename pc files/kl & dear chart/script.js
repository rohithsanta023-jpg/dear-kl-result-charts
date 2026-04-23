let data = [];
let currentType = "kerala";

fetch('data.json')
.then(res => res.json())
.then(json => data = json);

function setType(type){
  currentType = type;
  loadData();
}

function loadData(){
  let date = document.getElementById("datePicker").value;
  let resultDiv = document.getElementById("result");

  let found = data.find(d => d.date === date);

  if(!found){
    resultDiv.innerHTML = "No data";
    return;
  }

  if(currentType === "kerala"){
    resultDiv.innerHTML = `
      <h3>Kerala 3PM</h3>
      <img src="${found.kerala.image}">
      <p>${found.kerala.result}</p>
    `;
  } else {
    resultDiv.innerHTML = `
      <h3>Dear 1PM</h3>
      <img src="${found.dear["1pm"].image}">
      <p>${found.dear["1pm"].result}</p>

      <h3>Dear 6PM</h3>
      <img src="${found.dear["6pm"].image}">
      <p>${found.dear["6pm"].result}</p>

      <h3>Dear 8PM</h3>
      <img src="${found.dear["8pm"].image}">
      <p>${found.dear["8pm"].result}</p>
    `;
  }

  generateChart(found);
}

function generateChart(found){
  let numbers = [];

  if(currentType === "kerala"){
    numbers = found.kerala.result.split("").map(Number);
  } else {
    numbers = found.dear["1pm"].result.split("").map(Number);
  }

  let count = Array(10).fill(0);
  numbers.forEach(n => count[n]++);

  new Chart(document.getElementById("chart"), {
    type: 'bar',
    data: {
      labels: ['0','1','2','3','4','5','6','7','8','9'],
      datasets: [{
        label: 'Number Frequency',
        data: count
      }]
    }
  });
}