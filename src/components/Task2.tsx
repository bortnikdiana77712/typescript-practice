import { useEffect } from "react";

// 2. Массивы

// Создайте функцию `sumArray`, которая принимает массив чисел и возвращает их сумму.
function sumArray(numbers: number[]): number {
  return numbers.reduce((acc, num) => acc + num, 0);
}

// Напишите функцию `findMax`, которая принимает массив чисел и возвращает максимальное значение (или `undefined`, если массив пустой).
function findMax(numbers: number[]): number | undefined {
  if (numbers.length === 0) {
    return undefined;
  }
  return Math.max(...numbers);
}

// Создайте функцию `filterStrings`, которая принимает массив строк и возвращает новый массив, содержащий только строки длиной более 5 символов.
function filterStrings(strings: string[]): string[] {
  return strings.filter((str) => str.length > 5);
}

// Объявите массив-кортеж `[string, number, boolean]` и напишите функцию, которая принимает такой кортеж и возвращает строковое представление.
function formatTuple(tuple: [string, number, boolean]): string {
  const [str, num, bool] = tuple;
  return `String: ${str}, Number: ${num}, Boolean: ${bool}`;
}

export const Task2: React.FC = () => {
  useEffect(() => {
    console.log("Task 2");

    const numbers1 = [1, 56, 3, 4, 5];
    console.log(sumArray(numbers1));

    const numbers2 = [10, 45, 3, 78, 22];
    console.log(findMax(numbers2));

    const strings = [
      "hello",
      "world!",
      "react",
      "javascript",
      "code",
      "some names",
    ];
    console.log(filterStrings(strings));

    const myTuple: [string, number, boolean] = ["Hello", 42, true];
    console.log(formatTuple(myTuple));
  }, []);

  return (
    <>
      <h1>Task 2</h1>
    </>
  );
};
