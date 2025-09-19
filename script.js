function convertTemperature() {
      let temp = document.getElementById("temperature").value;
      let scale = document.getElementById("scale").value;
      let resultBox = document.getElementById("result");

      if (temp === "") {
        resultBox.innerHTML = "⚠️ Please enter a value.";
        resultBox.style.color = "red";
        return;
      }

      temp = parseFloat(temp);
      let result = "";

      if (scale === "celsius") {
        let f = (temp * 9/5) + 32;
        result = `${temp}°C = ${f.toFixed(2)}°F`;
      } else {
        let c = (temp - 32) * 5/9;
        result = `${temp}°F = ${c.toFixed(2)}°C`;
      }

      resultBox.innerHTML = result;
      resultBox.style.color = "#333";
    }