import { useEffect } from "react";

// 5. Type Alias (Псевдонимы типов)

// Создайте псевдоним `UserId` для типа `string` и используйте его в объекте пользователя.
type UserId = string;

interface User {
  name: string;
  age: number;
  email: string;
  id: UserId;
}

//Определите тип `Point` как объект с полями `x` и `y` (оба `number`). Напишите функцию `distance`, вычисляющую расстояние между двумя точками.
type Point = {
  x: number;
  y: number;
};

function distance(p1: Point, p2: Point): number {
  return Math.sqrt((p2.x - p1.x) ** 2 + (p2.y - p1.y) ** 2);
}

// Создайте union-тип `Status` со значениями `'idle' | 'loading' | 'success' | 'error'` и используйте его в функции, имитирующей загрузку данных.
type Status = "idle" | "loading" | "success" | "error";

function fetchData(status: Status): string {
  switch (status) {
    case "idle":
      return "Idle";
    case "loading":
      return "Loading...";
    case "success":
      return "Success!";
    case "error":
      return "Error!";
    default:
      return "Unknown status";
  }
}

// Определите generic-тип `Result<T>` с полями `data: T` и `error?: string`. Создайте пример успешного и неуспешного результата.
type Result<T> = {
  data: T;
  error?: string;
};

function successResult<T>(data: T): Result<T> {
  return { data };
}

function errorResult<T>(errorMessage: string): Result<T> {
  return { data: {} as T, error: errorMessage };
}

export const Task5: React.FC = () => {
  useEffect(() => {
    console.log("Task 5");

    const user: User = {
      name: "Alice",
      age: 25,
      email: "alice@example.com",
      id: "12345",
    };
    console.log(user);

    const pA: Point = { x: 0, y: 0 };
    const pB: Point = { x: 3, y: 4 };
    console.log(distance(pA, pB));

    console.log(fetchData("loading"));
    console.log(fetchData("success"));

    console.log(successResult<string>('Hello World'));
    console.log(errorResult<string>('Something went wrong'));
  }, []);

  return (
    <>
      <h1>Task 5</h1>
    </>
  );
};
