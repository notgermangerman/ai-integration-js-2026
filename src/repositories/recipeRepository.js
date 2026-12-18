import path from 'node:path';
import { readFile } from "fs/promises";
import { validateDishTitle } from "../validators/dishValidator.js"

export async function getIngredients(dishTitle) {
    validateDishTitle(dishTitle);

    // Возвращает текст файла как string
    const filepath = path.join(import.meta.dirname, "../../database/recipes.json");
    const content = await readFile(filepath, "utf-8");

    try {
        const recipes = JSON.parse(content);

        for (let recipe of recipes) {
            console.log(recipe);
        }

    } catch (error) {
        console.error("Ошибка при парсинге");
    }
}