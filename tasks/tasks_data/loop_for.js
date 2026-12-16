const lessonData = {
  title: "Python — Задачи",
  topic: "Цикл for",
  footer: "Интерактивные задачи по Python",
  tasks: [
    {
      id: "task1",
      title: "Завдання 1",
      conditions: [
        "Напишіть програму, яка виводить слова «Python is awesome!» 10 разів, кожне на окремому рядку."
      ],
      solution: `for i in range(10):
    print("Python is awesome!")`
    },
    {
      id: "task2",
      title: "Завдання 2",
      conditions: [
        "Дано два цілих числа <code>m</code> та <code>n</code> (<code>m &le; n</code>).",
        "Напишіть програму, яка виводить усі цілі числа від <code>m</code> до <code>n</code> включно."
      ],
      solution: `m = int(input())
n = int(input())
for i in range(m, n + 1):
    print(i)`
    },
    {
      id: "task3",
      title: "Завдання 3",
      conditions: [
        "Дано натуральне число <code>n</code>.",
        "Напишіть програму, яка обчислює суму всіх натуральних чисел від 1 до <code>n</code> включно."
      ],
      solution: `n = int(input())
total = 0
for i in range(1, n + 1):
    total += i
print(total)`
    },
    {
      id: "task4",
      title: "Завдання 4",
      conditions: [
        "На вхід програмі подається натуральне число <code>n</code>, а потім <code>n</code> цілих чисел, кожне на окремому рядку.",
        "Напишіть програму, яка підраховує кількість парних чисел серед введених."
      ],
      solution: `n = int(input())
count = 0
for _ in range(n):
    num = int(input())
    if num % 2 == 0:
        count += 1
print(count)`
    },
    {
      id: "task5",
      title: "Завдання 5",
      conditions: [
        "Дано натуральне число <code>n</code> (<code>n &le; 12</code>).",
        "Напишіть програму, яка обчислює факторіал числа <code>n</code> (<code>n! = 1 &times; 2 &times; ... &times; n</code>)."
      ],
      solution: `n = int(input())
fact = 1
for i in range(1, n + 1):
    fact *= i
print(fact)`
    },
    {
      id: "task6",
      title: "Завдання 6",
      conditions: [
        "Дано натуральне число <code>n</code> (<code>n &le; 9</code>).",
        "Напишіть програму, яка друкує таблицю множення для числа <code>n</code> від 1 до 10 включно."
      ],
      solution: `n = int(input())
for i in range(1, 11):
    print(f"{n} x {i} = {n * i}")`
    },
    {
      id: "task7",
      title: "Завдання 7",
      conditions: [
        "Дано натуральне число <code>n</code>.",
        "Напишіть програму, яка виводить зірковий прямокутний трикутник із катетами довжиною <code>n</code> (у <code>i</code>-ому рядку виводиться <code>i</code> зірочок <code>*</code>)."
      ],
      solution: `n = int(input())
for i in range(1, n + 1):
    print("*" * i)`
    },
    {
      id: "task8",
      title: "Додаткове завдання",
      conditions: [
        "Дано натуральне число <code>n</code> (<code>n &le; 9</code>).",
        "Напишіть програму, яка друкує таблицю множення для всіх чисел від 1 до <code>n</code> включно.",
        "<em>Примітка: Для кожного числа виводьте множення на числа від 1 до 9 включно, розділяючи таблиці порожнім рядком.</em>"
      ],
      solution: `n = int(input())
for i in range(1, n + 1):
    for j in range(1, 10):
        print(f"{i} * {j} = {i * j}")
    print()`
    }
  ]
};
