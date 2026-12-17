const lessonData = {
  title: "Python — Задачи",
  topic: "Методи словників та вбудовані функції",
  footer: "Интерактивные задачи по Python",
  tasks: [
    {
      id: "task1",
      title: "Завдання 1",
      conditions: [
        "Дан словник: <code>user = {'login': 'admin', 'role': 'editor'}</code>.",
        "Безпечно отримайте значення за ключем <code>'email'</code> за допомогою методу <code>get()</code> (якщо ключа немає, поверніть рядок <code>'Не вказано'</code>) та виведіть результат."
      ],
      solution: `user = {'login': 'admin', 'role': 'editor'}
email = user.get('email', 'Не вказано')
print(email)`
    },
    {
      id: "task2",
      title: "Завдання 2",
      conditions: [
        "Дан порожній словник: <code>data = {}</code>.",
        "Додайте до нього пари <code>'a': 1</code> та <code>'b': 2</code> за допомогою методу <code>update()</code> та виведіть словник на екран."
      ],
      solution: `data = {}
data.update({'a': 1, 'b': 2})
print(data)`
    },
    {
      id: "task3",
      title: "Завдання 3",
      conditions: [
        "Дан словник <code>{'x': 10, 'y': 20, 'z': 30}</code>.",
        "Виведіть на екран: кількість пар у словнику, список усіх ключів та список усіх значень."
      ],
      solution: `d = {'x': 10, 'y': 20, 'z': 30}

print('Кількість елементів у словнику:', len(d))
print('Ключі:', list(d.keys()))
print('Значення:', list(d.values()))`
    },
    {
      id: "task4",
      title: "Завдання 4",
      conditions: [
        "Дан словник <code>settings = {'theme': 'dark', 'notifications': True}</code>. Використовуючи методи словників:",
        "1) переконайтеся, що ключ <code>'language'</code> існує зі значенням за замовчуванням <code>'uk'</code> за допомогою <code>setdefault()</code>;<br>2) оновіть значення <code>'theme'</code> на <code>'light'</code> через <code>update()</code>;<br>3) виведіть оновлений словник."
      ],
      solution: `settings = {'theme': 'dark', 'notifications': True}

settings.setdefault('language', 'uk')
settings.update({'theme': 'light'})

print(settings)`
    },
    {
      id: "task5",
      title: "Завдання 5",
      conditions: [
        "Дан словник <code>{'a': 1, 'b': 2, 'c': 3, 'd': 4}</code>. Використовуючи методи словників:",
        "1) видаліть елемент із ключем <code>'b'</code> за допомогою <code>pop()</code>;<br>2) видаліть останню додану пару ключ-значення за допомогою <code>popitem()</code>;<br>3) повністю очистьте словник і виведіть результат."
      ],
      solution: `d = {'a': 1, 'b': 2, 'c': 3, 'd': 4}

d.pop('b')
d.popitem()
d.clear()

print(d)`
    },
    {
      id: "task6",
      title: "Завдання 6",
      conditions: [
        "Дан словник витрат <code>expenses = {'food': 1200, 'transport': 450, 'books': 800, 'coffee': 150}</code>.",
        "Виведіть на екран загальну суму всіх витрат та різницю між найбільшою і найменшою витратою."
      ],
      solution: `expenses = {'food': 1200, 'transport': 450, 'books': 800, 'coffee': 150}

vals = expenses.values()
print('Сума витрат:', sum(vals))
print('max - min:', max(vals) - min(vals))`
    },
    {
      id: "task7",
      title: "Завдання 7",
      conditions: [
        "Дано два списки однакової довжини: <code>keys = ['id', 'status', 'code']</code> та <code>values = [101, 'active', 200]</code>.",
        "Створіть із них словник за допомогою функцій <code>dict()</code> та <code>zip()</code> і виведіть його на екран."
      ],
      solution: `keys = ['id', 'status', 'code']
values = [101, 'active', 200]

result = dict(zip(keys, values))
print(result)`
    },
    {
      id: "task8",
      title: "Завдання 8",
      conditions: [
        "Дан список ключів <code>fields = ['name', 'surname', 'age']</code>.",
        "Створіть словник із цими ключами та однаковим початковим значенням <code>None</code> за допомогою методу <code>dict.fromkeys()</code> і виведіть результат."
      ],
      solution: `fields = ['name', 'surname', 'age']

profile = dict.fromkeys(fields, None)
print(profile)`
    },
    {
      id: "task9",
      title: "Завдання 9",
      conditions: [
        "Дано два словники: <code>d1 = {'a': 10, 'b': 20}</code> та <code>d2 = {'b': 99, 'c': 30}</code>.",
        "Створіть поверхневу копію словника <code>d1</code> методом <code>copy()</code>, об'єднайте її зі словником <code>d2</code> та виведіть результат (оригінальний <code>d1</code> має залишитися без змін)."
      ],
      solution: `d1 = {'a': 10, 'b': 20}
d2 = {'b': 99, 'c': 30}

merged = d1.copy()
merged.update(d2)

print(merged)`
    },
    {
      id: "task10",
      title: "Завдання 10",
      conditions: [
        "Дан словник <code>stats = {'b': 2, 'a': 5, 'c': 1}</code>.",
        "Виведіть список пар <code>(ключ, значення)</code>, відсортований за ключами в алфавітному порядку."
      ],
      solution: `stats = {'b': 2, 'a': 5, 'c': 1}

sorted_items = sorted(stats.items())
print(sorted_items)`
    }
  ]
};