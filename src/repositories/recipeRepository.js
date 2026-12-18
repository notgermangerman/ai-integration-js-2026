import path from 'node:path';
import { readFile } from "fs/promises";
import { validateDishTitle } from "../validators/dishValidator.js"

export async function getIngredients(dishTitle) {
    validateDishTitle(dishTitle);

    // Возвращает текст файла как string
    const filepath = path.join(import.meta.dirname, "../../database/recipes.json");
    const content = await readFile(filepath, "utf-8");

    // TODO: Преобразовать текст в объект и найти список ингредиентов для
    // заданного блюда. Есть ли такого блюда нет, то вывести пустой список ингредиентов
    if (!content) {
        console.log("Не прочитали файл");
    }
}