const lessonData = {
  title: "Python — Задачи",
  topic: "Функции",
  footer: "Интерактивные задачи по Python",
  tasks: [
    {
      id: "task1",
      title: "Завдання 1",
      conditions: [
        "Напишіть функцію <code>calculate_age()</code>, яка запитує у користувача рік його народження за допомогою функції <code>input()</code>.",
        "Функція має обчислити вік користувача (віднявши рік народження від поточного 2026 року) та вивести результат на екран за допомогою <code>print()</code>."
      ],
      solution: `def calculate_age():
    year_of_birth = int(input("Введіть ваш рік народження: "))
    current_year = 2026
    age = current_year - year_of_birth
    print(f"Ваш вік: {age}")


calculate_age()`
    },
    {
      id: "task2",
      title: "Завдання 2",
      conditions: [
        "Створіть функцію <code>calc(a, b)</code>, яка приймає два числа як параметри та виводить у консоль їхню суму.",
        "Викличте функцію двічі з різними аргументами (наприклад, <code>5, 10</code> та <code>23, 7</code>)."
      ],
      solution: `def calc(a, b):
    total = a + b
    print("Сума дорівнює:", total)


calc(5, 10)
calc(23, 7)`
    },
    {
      id: "task3",
      title: "Завдання 3",
      conditions: [
        "Напишіть функцію <code>greet_user(name)</code>, яка приймає ім'я користувача як параметр і виводить на екран персональне привітання (наприклад, <code>Привіт, Олено!</code>).",
        "Запитайте ім'я у користувача з клавіатури та передайте його у функцію."
      ],
      solution: `def greet_user(name):
    print(f"Привіт, {name}!")


user_name = input("Введіть ваше ім'я: ")
greet_user(user_name)`
    },
    {
      id: "task4",
      title: "Завдання 4",
      conditions: [
        "Створіть функцію <code>get_rectangle_area()</code>, яка запитує у користувача довжину та ширину прямокутника і повертає його площу.",
        "Викличте функцію, збережіть результат у змінну та виведіть площу на екран."
      ],
      solution: `def get_rectangle_area():
    height = int(input("Введіть довжину прямокутника: "))
    width = int(input("Введіть ширину прямокутника: "))
    area = height * width
    return area


area = get_rectangle_area()
print("Площа прямокутника:", area)`
    },
    {
      id: "task5",
      title: "Завдання 5",
      conditions: [
        "Напишіть функцію <code>get_string_length()</code>, яка отримує від користувача рядок і повертає кількість символів у цьому рядку.",
        "Викличте функцію та виведіть отриману кількість символів на екран."
      ],
      solution: `def get_string_length():
    user_input = input("Введіть рядок: ")
    length = len(user_input)
    return length


length = get_string_length()
print("Кількість символів у рядку:", length)`
    },
    {
      id: "task6",
      title: "Завдання 6",
      conditions: [
        "Отримайте від користувача ціле число та передайте його як аргумент у функцію <code>count_digits(number)</code>.",
        "Функція повинна повернути кількість цифр у цьому числі (підказка: число можна перетворити на рядок за допомогою <code>str()</code> та знайти його довжину функцією <code>len()</code>).",
        "Виведіть кількість цифр на екран за допомогою функції <code>print()</code>."
      ],
      solution: `def count_digits(number):
    num_str = str(number)
    return len(num_str)


number = int(input("Введіть число: "))
num_digits = count_digits(number)
print("Кількість цифр у числі:", num_digits)`
    },
    {
      id: "task7",
      title: "Завдання 7",
      conditions: [
        "Напишіть функцію <code>celsius_to_fahrenheit(celsius)</code>, яка приймає температуру в градусах Цельсія та повертає її значення у градусах Фаренгейта.",
        "<em>Підказка: формула переведення — <code>F = C * 1.8 + 32</code>.</em>",
        "Отримайте температуру від користувача, викличте функцію та виведіть результат."
      ],
      solution: `def celsius_to_fahrenheit(celsius):
    fahrenheit = celsius * 1.8 + 32
    return fahrenheit


temp_c = float(input("Введіть температуру в градусах Цельсія: "))
temp_f = celsius_to_fahrenheit(temp_c)
print("Температура за Фаренгейтом:", temp_f)`
    },
    {
      id: "task8",
      title: "Додаткове завдання",
      conditions: [
        "Напишіть функцію <code>calculate_average(a, b, c)</code>, яка приймає три числа та повертає їхнє середнє арифметичне.",
        "Запитайте три числа у користувача, передайте їх у функцію та виведіть результат на екран."
      ],
      solution: `def calculate_average(a, b, c):
    return (a + b + c) / 3


x = float(input("Введіть перше число: "))
y = float(input("Введіть друге число: "))
z = float(input("Введіть третє число: "))

avg = calculate_average(x, y, z)
print("Середнє арифметичне:", avg)`
    }
  ]
};
