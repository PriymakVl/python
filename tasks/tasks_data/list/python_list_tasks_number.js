const lessonData = {
  title: "Python — Задачи",
  topic: "Робота з цифрами числа через перетворення в рядок",
  footer: "Интерактивные задачи по Python",
  tasks: [
    {
      id: "task1",
      title: "Завдання 1",
      conditions: [
        "Отримайте від користувача ціле додатне число.",
        "Виведіть у консоль першу цифру цього числа."
      ],
      solution: `def first_digit(number):
    return str(number)[0]

number = int(input("Введіть число: "))
print("Перша цифра числа:", first_digit(number))`
    },
    {
      id: "task2",
      title: "Завдання 2",
      conditions: [
        "Отримайте від користувача ціле додатне число.",
        "Виведіть у консоль останню цифру цього числа."
      ],
      solution: `def last_digit(number):
    return str(number)[-1]

number = int(input("Введіть число: "))
print("Остання цифра числа:", last_digit(number))`
    },
    {
      id: "task3",
      title: "Завдання 3",
      conditions: [
        "Отримайте від користувача ціле додатне число.",
        "Виведіть у консоль суму першої та останньої цифри цього числа."
      ],
      solution: `def sum_first_last_digit(number):
    number_str = str(number)
    first = int(number_str[0])
    last = int(number_str[-1])
    return first + last

number = int(input("Введіть число: "))
print("Сума першої та останньої цифри:", sum_first_last_digit(number))`
    },
    {
      id: "task4",
      title: "Завдання 4",
      conditions: [
        "Користувач вводить два цілих додатних числа.",
        "Перевірте, чи збігаються перші цифри цих чисел, та виведіть відповідне повідомлення."
      ],
      solution: `def check_first_digits(num1, num2):
    return str(num1)[0] == str(num2)[0]

number1 = int(input("Введіть перше число: "))
number2 = int(input("Введіть друге число: "))

if check_first_digits(number1, number2):
    print("Перші цифри збігаються.")
else:
    print("Перші цифри не збігаються.")`
    },
    {
      id: "task5",
      title: "Завдання 5",
      conditions: [
        "Отримайте від користувача ціле додатне число.",
        "Виведіть кількість цифр у цьому числі, перетворивши його в рядок."
      ],
      solution: `number = int(input("Введіть число: "))
digits_count = len(str(number))

print("Кількість цифр у числі:", digits_count)`
    }
  ]
};
