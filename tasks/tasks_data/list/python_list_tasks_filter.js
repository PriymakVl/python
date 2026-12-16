const lessonData = {
  title: "Python — Задачи",
  topic: "Фільтрація та перетворення списків (filter, map, lambda)",
  footer: "Интерактивные задачи по Python",
  tasks: [
    {
      id: "task1",
      title: "Завдання 1",
      conditions: [
        "Є список <code>a = [1, 3, 5, 7, 2]</code>.",
        "За допомогою функції <code>filter()</code> отримайте та виведіть новий список з усіх елементів, які менші за <code>5</code>."
      ],
      solution: `# Варіант 1 — зі звичайною функцією
a = [1, 3, 5, 7, 2]

def less_than_five(elem):
    return elem < 5

result = list(filter(less_than_five, a))
print(result)

# Варіант 2 — з lambda-функцією
result_lambda = list(filter(lambda x: x < 5, a))
print(result_lambda)`
    },
    {
      id: "task2",
      title: "Завдання 2",
      conditions: [
        "Дан список рядків <code>['уж', 'змея', '', 'питон']</code>.",
        "Видаліть з нього всі рядки з довжиною менше п'яти символів та виведіть результат на екран."
      ],
      solution: `li = ['уж', 'змея', '', 'питон']
li = list(filter(lambda x: len(x) > 4, li))

print('Кінцевий результат:', li)`
    },
    {
      id: "task3",
      title: "Завдання 3",
      conditions: [
        "Дан список цілих чисел <code>[9, -3, 5, 0, -3]</code>.",
        "Виведіть на екран суму абсолютних значень (модулів) його елементів за допомогою <code>map()</code> та <code>abs()</code>."
      ],
      solution: `li = [9, -3, 5, 0, -3]
s = sum(map(lambda x: abs(x), li))

print('Сума абсолютних значень:', s)`
    },
    {
      id: "task4",
      title: "Завдання 4",
      conditions: [
        "Дан список чисел <code>nums = [12, 7, 18, 5, 24, 9]</code>.",
        "Відфільтруйте тільки парні числа та виведіть отриманий список на екран."
      ],
      solution: `nums = [12, 7, 18, 5, 24, 9]
even_nums = list(filter(lambda x: x % 2 == 0, nums))

print('Парні числа:', even_nums)`
    },
    {
      id: "task5",
      title: "Завдання 5",
      conditions: [
        "Дан список чисел <code>nums = [2, 4, 6, 8]</code>.",
        "За допомогою <code>map()</code> створіть новий список, у якому кожне число піднесено до квадрата, і виведіть його."
      ],
      solution: `nums = [2, 4, 6, 8]
squares = list(map(lambda x: x ** 2, nums))

print('Квадрати чисел:', squares)`
    }
  ]
};
