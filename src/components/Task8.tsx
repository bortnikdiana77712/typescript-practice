import { useEffect } from "react";

// 8. Комбинированное задание

//Создайте небольшой модуль «Библиотека»:

// Интерфейс `Book` с полями: `id`, `title`, `author`, `year`.
interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
}

// Enum `Genre` с жанрами: `Fiction`, `NonFiction`, `Science`.
enum Genre {
  Fiction = "Fiction",
  NonFiction = "NonFiction",
  Science = "Science",
}

// Тип `LibraryItem` как пересечение `Book` и объекта с полем `genre: Genre`.
type LibraryItem = Book & { genre: Genre };

// Функция `addBook`, принимающая данные книги и возвращающая `LibraryItem`.
function addBook(
  id: number,
  title: string,
  author: string,
  year: number,
  genre: Genre,
): LibraryItem {
  return { id, title, author, year, genre };
}

// Функция `findByAuthor`, принимающая массив книг и имя автора, возвращающая массив найденных книг.
function findByAuthor(books: LibraryItem[], author: string): LibraryItem[] {
  return books.filter(
    (book) => book.author.toLowerCase() === author.toLowerCase(),
  );
}

export const Task8: React.FC = () => {
  useEffect(() => {
    console.log("Task 8");

    const book1 = addBook(1, "Война и мир", "Лев Толстой", 1869, Genre.Fiction);
    const book2 = addBook(5, "Преступление и наказание", "Федор Достоевский", 1866, Genre.Fiction);
    const book3 = addBook(3, "Анна Каренина", "Лев Толстой", 1877, Genre.Fiction);

    console.log(book1);

    const library: LibraryItem[] = [book1, book2, book3];
    console.log(library);

    console.log(findByAuthor(library, "Лев Толстой"));
  }, []);

  return (
    <>
      <h1>Task 8</h1>
    </>
  );
};
