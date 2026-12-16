const lessonData = {
  title: "Python — Задачи",
  topic: "Словники: створення та доступ за ключем",
  footer: "Интерактивные задачи по Python",
  tasks: [
    {
      id: "task1",
      title: "Завдання 1",
      conditions: [
        "Створіть словник <code>person</code> із ключами <code>'name'</code>, <code>'age'</code> та <code>'city'</code>, заповнивши їх довільними значеннями.",
        "Виведіть створений словник на екран."
      ],
      solution: `person = {'name': 'Олена', 'age': 25, 'city': 'Київ'}
print(person)`
    },
    {
      id: "task2",
      title: "Завдання 2",
      conditions: [
        "Дан словник: <code>prices = {'apple': 30, 'banana': 45, 'orange': 60}</code>.",
        "Змініть ціну для ключа <code>'banana'</code> на число <code>50</code> та виведіть оновлений словник на екран."
      ],
      solution: `prices = {'apple': 30, 'banana': 45, 'orange': 60}
prices['banana'] = 50
print(prices)  # {'apple': 30, 'banana': 50, 'orange': 60}`
    },
    {
      id: "task3",
      title: "Завдання 3",
      conditions: [
        "Дан словник: <code>student = {'name': 'Іван', 'course': 2}</code>.",
        "Додайте до нього нову пару ключ-значення <code>'grade': 95</code> та видаліть ключ <code>'course'</code> за допомогою оператора <code>del</code>.",
        "Виведіть словник у консоль."
      ],
      solution: `student = {'name': 'Іван', 'course': 2}
student['grade'] = 95
del student['course']
print(student)  # {'name': 'Іван', 'grade': 95}`
    },
    {
      id: "task4",
      title: "Завдання 4",
      conditions: [
        "Дан словник оцінок <code>marks = {'math': 10, 'physics': 11, 'history': 9}</code>.",
        "Виведіть на екран суму оцінок з математики та історії, звертаючись до значень за ключами."
      ],
      solution: `marks = {'math': 10, 'physics': 11, 'history': 9}
total = marks['math'] + marks['history']
print("Сума оцінок:", total)`
    },
    {
      id: "task5",
      title: "Завдання 5",
      conditions: [
        "Дан словник <code>swap_dict = {'first': 'початок', 'second': 'кінець'}</code>.",
        "Поміняйте місцями значення ключів <code>'first'</code> та <code>'second'</code> і виведіть результат."
      ],
      solution: `swap_dict = {'first': 'початок', 'second': 'кінець'}
swap_dict['first'], swap_dict['second'] = swap_dict['second'], swap_dict['first']
print(swap_dict)`
    }
  ]
};