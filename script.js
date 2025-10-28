  function calculateBMI() {
      // Get user input
      let weight = document.getElementById("weight").value;
      let height = document.getElementById("height").value;

      // Check if both inputs are filled
      if (weight === "" || height === "") {
        document.getElementById("result").textContent = "⚠️ Please enter both values!";
        document.getElementById("category").textContent = "";
        return;
      }

      // Convert height from cm to meters
      height = height / 100;

      // Calculate BMI
      let bmi = weight / (height * height);

      // Display BMI (rounded to 2 decimal places)
      document.getElementById("result").textContent = "Your BMI is: " + bmi.toFixed(2);

      // Determine BMI category
      let category = "";
      if (bmi < 18.5) {
        category = "Underweight 😕";
      } else if (bmi >= 18.5 && bmi < 24.9) {
        category = "Normal weight 😊";
      } else if (bmi >= 25 && bmi < 29.9) {
        category = "Overweight 😐";
      } else {
        category = "Obese 😟";
      }

      // Display category
      document.getElementById("category").textContent = "Category: " + category;
    }