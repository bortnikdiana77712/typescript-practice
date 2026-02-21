import { useEffect } from "react";

// 7. Enum (Перечисления)

// Создайте числовой enum `DaysOfWeek` с днями недели (Пн, Вт, Ср, Чт, Пт, Сб, Вс).
enum DaysOfWeek {
  Monday = 1,
  Tuesday,
  Wednesday,
  Thursday,
  Friday,
  Saturday,
  Sunday,
}

// Напишите функцию `getDayName`, которая принимает значение `DaysOfWeek` и возвращает строку с названием дня.
function getDayName(day: DaysOfWeek): string {
  switch (day) {
    case DaysOfWeek.Monday:
      return "Monday";
    case DaysOfWeek.Tuesday:
      return "Tuesday";
    case DaysOfWeek.Wednesday:
      return "Wednesday";
    case DaysOfWeek.Thursday:
      return "Thursday";
    case DaysOfWeek.Friday:
      return "Friday";
    case DaysOfWeek.Saturday:
      return "Saturday";
    case DaysOfWeek.Sunday:
      return "Sunday";
    default:
      return "Invalid day";
  }
}

// Создайте строковый enum `OrderStatus` со значениями `'pending'`, `'shipped'`, `'delivered'`, `'cancelled'`.
enum OrderStatus {
  Pending = "pending",
  Shipped = "shipped",
  Delivered = "delivered",
  Cancelled = "cancelled",
}

// Напишите функцию `canEditOrder`, которая принимает `OrderStatus` и возвращает `true`, только если статус `'pending'`.
function canEditOrder(status: OrderStatus): boolean {
  return status === OrderStatus.Pending;
}

export const Task7: React.FC = () => {
  useEffect(() => {
    console.log("Task 7");

    console.log(DaysOfWeek.Monday);

    console.log(getDayName(DaysOfWeek.Monday));

    console.log(OrderStatus.Pending);

    console.log(canEditOrder(OrderStatus.Pending));
    console.log(canEditOrder(OrderStatus.Delivered));
  }, []);

  return (
    <>
      <h1>Task 7</h1>
    </>
  );
};
