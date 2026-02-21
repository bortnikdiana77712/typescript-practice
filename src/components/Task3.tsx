import { useEffect } from "react";

// 3. Объекты

// Создайте объект `user` с полями `name` (string), `age` (number) и `email` (string). Добавьте типизацию.
interface User {
  name: string;
  age: number;
  email: string;
}

// Напишите функцию `createUser`, которая принимает имя, возраст и email, и возвращает объект пользователя.
function createUser(name: string, age: number, email: string): User {
  return { name, age, email };
}

interface Contact {
  name: string;
  phone?: string;
}
// Создайте объект с опциональным полем `phone?: string` и напишите функцию, которая безопасно выводит номер телефона или сообщение «Телефон не указан».
function getNumber(contact: Contact): string {
  if (contact.phone) {
    return contact.phone;
  } else {
    return "Телефон не указан";
  }
}

export const Task3: React.FC = () => {
  useEffect(() => {
    console.log("Task 3");

    console.log(createUser("Alice Smith", 25, "alice@example.com"));

    const contact1: Contact = { name: "Anna" };
    const contact2: Contact = { name: "Olga", phone: "+3752922244555" };
    console.log(getNumber(contact1));
    console.log(getNumber(contact2));
  }, []);

  return (
    <>
      <h1>Task 3</h1>
    </>
  );
};
