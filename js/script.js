const APP_ID = "0426a44f";
const API_KEY = "25bac63661433e268b36190b4911ab57";

const input = document.getElementById("foodInput");
const resultado = document.getElementById("resultado");
const boton = document.getElementById("analyzeBtn");

boton.addEventListener("click", async () => {
  const food = input.value.trim();
  if (!food) {
    resultado.innerHTML = "<p>Por favor escribe un alimento.</p>";
    resultado.classList.remove("oculto");
    return;
  }

  resultado.innerHTML = "<p>Analizando... ⏳</p>";
  resultado.classList.remove("oculto");

  try {
    const res = await fetch("https://trackapi.nutritionix.com/v2/natural/nutrients", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-app-id": APP_ID,
        "x-app-key": API_KEY
      },
      body: JSON.stringify({ query: food })
    });

    if (!res.ok) throw new Error(`Error: ${res.status}`);

    const data = await res.json();
    const foodData = data.foods[0];

    const calorias = Math.round(foodData.nf_calories);
    const proteinas = Math.round(foodData.nf_protein);
    const grasas = Math.round(foodData.nf_total_fat);
    const carbohidratos = Math.round(foodData.nf_total_carbohydrate);

    // Nuevos datos de porción
    const cantidadPorciones = foodData.serving_qty;
    const unidadPorcion = foodData.serving_unit;
    const pesoGramos = foodData.serving_weight_grams;

    let salud = "Moderadamente saludable 🟡";
    if (calorias < 200 && grasas < 10) salud = "Muy saludable 🟢";
    if (calorias > 500 || grasas > 30) salud = "Poco saludable 🔴";

    resultado.innerHTML = `
      <h3>🍽️ Resultado para: <em>${foodData.food_name}</em></h3>
      <p><strong>Tamaño de la porción:</strong> ${cantidadPorciones} ${unidadPorcion} (${pesoGramos} g)</p>
      <p><strong>🔥 Calorías:</strong> ${calorias} kcal</p>
      <p><strong>💪 Proteínas:</strong> ${proteinas} g</p>
      <p><strong>🧈 Grasas:</strong> ${grasas} g</p>
      <p><strong>🍞 Carbohidratos:</strong> ${carbohidratos} g</p>
      <p><strong>✅ Salud general:</strong> ${salud}</p>
    `;
  } catch (error) {
    resultado.innerHTML = `<p>⚠️ ${error.message}. Intenta de nuevo.</p>`;
  }
});
