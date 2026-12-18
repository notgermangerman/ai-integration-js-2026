import path from 'node:path';
import { readFile } from "fs/promises";
import { validateDishTitle } from "../validators/dishValidator.js"

export async function getIngredients(dishTitle) {
    validateDishTitle(dishTitle);

    // Возвращает текст файла как string
    const filepath = path.join(import.meta.dirname, "../../database/recipes.json");
    const content = await readFile(filepath, "utf-8");

<<<<<<< HEAD
    // TODO: Преобразовать текст в объект и найти список ингредиентов для
    // заданного блюда. Есть ли такого блюда нет, то вывести пустой список ингредиентов
    if (!content) {
        console.log("Не прочитали файл");
=======
    try {
        const recipes = JSON.parse(content);

        for (let recipe of recipes) {
            console.log(recipe);
        }

    } catch (error) {
        console.error("Ошибка при парсинге");
>>>>>>> 75e4d8be6a2b8088381dbeb69a9bff679e30f788
    }
}