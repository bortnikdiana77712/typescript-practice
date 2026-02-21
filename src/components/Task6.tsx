import { useEffect } from "react";

// 6. Interface (Интерфейсы)

// Создайте интерфейс `Person` с полями `name`, `age` и опциональным `email`. Реализуйте объект, соответствующий этому интерфейсу.
interface Person {
  name: string;
  age: number;
  email?: string;
}

const person1: Person = {
  name: "Alice",
  age: 25,
  email: "alice@example.com",
};

const person2: Person = {
  name: "Jonh",
  age: 30,
};

// Расширьте интерфейс `Person` и создайте `Employee` с дополнительным полем `employeeId: number`.
interface Employee extends Person {
  employeeId: number;
}

const employee: Employee = {
  name: "Bob",
  age: 35,
  employeeId: 12345,
};

// Создайте интерфейс `Printable` с методом `print(): string`. Реализуйте его для объекта `Book` с полями `title` и `author`.
interface Printable {
  print(): string;
}

interface Book {
  title: string;
  author: string;
}

class BookImpl implements Book, Printable {
  title: string;
  author: string;

  constructor(title: string, author: string) {
    this.title = title;
    this.author = author;
  }

  print(): string {
    return `"${this.title}" by ${this.author}`;
  }
}

// Напишите функцию `getFullInfo`, которая принимает `Person` и возвращает строку вида «{name}, {age} лет».
function getFullInfo(person: Person): string {
  return `${person.name}, ${person.age} лет`;
}

export const Task6: React.FC = () => {
  useEffect(() => {
    console.log("Task 6");

    console.log(person1);
    console.log(person2);

    console.log(employee);

    const book1 = new BookImpl("1984", "George Orwell");
    console.log(book1.print());

    console.log(getFullInfo(employee));
  }, []);

  return (
    <>
      <h1>Task 6</h1>
    </>
  );
};
