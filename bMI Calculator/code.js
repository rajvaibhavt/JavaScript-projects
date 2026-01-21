const form = document.querySelector('form');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);
    const result = document.querySelector('#results');

    if (isNaN(height) || height <= 0) {
        result.innerHTML = `Please give a valid height: ${height}`;
    } 
    else if (isNaN(weight) || weight <= 0) {
        result.innerHTML = `Please give a valid weight: ${weight}`;
    } 
    else {
        
        const bmi = (weight / ((height * height) / 10000)).toFixed(2);
        
        
      const ans =  result.innerHTML = `<span>Your BMI is: ${bmi}</span>`;
      if(ans<18.6){
        result.innerHTML =`<span>Your BMI is underweight: ${bmi}</span>`
      }
      else if(ans>18.6&& ans<24.9){
        result.innerHTML =`<span>Your BMI is normalweight: ${bmi}</span>`
      }
      else result.innerHTML =`<span>Your BMI is overweight: ${bmi}</span>`
        
    }
});