const countrySelect = document.getElementById("countrySelect");
const resultDiv = document.getElementById("result");

countrySelect.addEventListener("change", function () {
  const value = countrySelect.value;

  if (value === "") {
    resultDiv.innerHTML = "<p>Please select a city.</p>";
    return;
  }

  let data = "";

  if (value === "delhi") {
    data = "Delhi: Population – High, Hospitals – Many, Air Quality – Poor";
  } else if (value === "agra") {
    data = "Agra: Population – Medium, Hospitals – Limited, Air Quality – Moderate";
  } else if (value === "gurugram") {
    data = "Gurugram: Population – Medium, Hospitals – Good, Air Quality – Poor";
  } else if (value === "mathura") {
    data = "Mathura: Population – Low, Hospitals – Few, Air Quality – Moderate";
  }

  resultDiv.innerHTML = `<h3>Health Data</h3><p>${data}</p>`;
});
