export function readNutrient(food, nutrientNames) {
  const nutrients = food?.foodNutrients ?? []
  const match = nutrients.find((nutrient) =>
    nutrientNames.some((name) => nutrient.nutrientName?.toLowerCase().includes(name.toLowerCase())),
  )
  return Number(match?.value ?? 0)
}

export function toFoodMetrics(food) {
  return {
    calories: readNutrient(food, ['Energy']),
    protein_g: readNutrient(food, ['Protein']),
    carbs_g: readNutrient(food, ['Carbohydrate']),
    fat_g: readNutrient(food, ['Total lipid', 'Fat']),
    fiber_g: readNutrient(food, ['Fiber']),
  }
}

export function scaleMetrics(metrics, grams) {
  const amount = Number(grams)
  const factor = amount > 0 ? amount / 100 : 0

  return Object.fromEntries(
    Object.entries(metrics).map(([key, value]) => [key, Number((Number(value ?? 0) * factor).toFixed(1))]),
  )
}

export async function searchUsdaFoods(query) {
  const params = new URLSearchParams({
    query,
    api_key: import.meta.env.VITE_USDA_API_KEY,
    pageSize: '8',
    dataType: 'Survey (FNDDS),Foundation',
  })

  const response = await fetch(`https://api.nal.usda.gov/fdc/v1/foods/search?${params.toString()}`)
  const payload = await response.json()
  const foods = Array.isArray(payload.foods) ? payload.foods : []

  return foods.map((food) => ({
    ...food,
    caloriesPer100g: Math.round(readNutrient(food, ['Energy'])),
  }))
}
