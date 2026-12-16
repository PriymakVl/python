const lessonData = {
  title: "Python — Задачи",
  topic: "Рядки та перетворення між рядками і списками",
  footer: "Интерактивные задачи по Python",
  tasks: [
    {
      id: "task1",
      title: "Завдання 1",
      conditions: [
        "Дано рядок з числами, розділеними комою: <code>s = '2, 7, 5, 9'</code>.",
        "Перетворіть цей рядок у список цілих чисел <code>[2, 7, 5, 9]</code> та виведіть на екран."
      ],
      solution: `s = '2, 7, 5, 9'

lst_str = s.split(',')
lst = list(map(int, lst_str))

print(lst)`
    },
    {
      id: "task2",
      title: "Завдання 2",
      conditions: [
        "Користувач вводить два слова. Перевірте, чи збігаються перші літери цих слів (без урахування регістру).",
        "Виведіть відповідне повідомлення на екран."
      ],
      solution: `def check_first_letters(word1, word2):
    return word1[0].lower() == word2[0].lower()

word1 = input("Введіть перше слово: ")
word2 = input("Введіть друге слово: ")

if check_first_letters(word1, word2):
    print("Перші літери збігаються.")
else:
    print("Перші літери не збігаються.")`
    },
    {
      id: "task3",
      title: "Завдання 3",
      conditions: [
        "Отримайте від користувача слово та виведіть його останню літеру.",
        "Якщо слово закінчується на м'який знак (<code>'ь'</code>), виведіть передостанню літеру."
      ],
      solution: `def get_last_or_penultimate_letter(word):
    if word.endswith('ь'):
        return word[-2]
    else:
        return word[-1]

word = input("Введіть слово: ")
result = get_last_or_penultimate_letter(word)
print("Остання або передостання літера:", result)`
    },
    {
      id: "task4",
      title: "Завдання 4",
      conditions: [
        "Дан список слів <code>words = ['Python', 'це', 'круто']</code>.",
        "Об'єднайте всі слова зі списку в один рядок через пробіл за допомогою методу <code>join()</code> та виведіть результат."
      ],
      solution: `words = ['Python', 'це', 'круто']
sentence = ' '.join(words)

print(sentence)`
    },
    {
      id: "task5",
      title: "Завдання 5",
      conditions: [
        "Користувач вводить речення з кількох слів через пробіл.",
        "Розбийте рядок на список слів та виведіть кількість слів у реченні."
      ],
      solution: `text = input("Введіть речення: ")
words = text.split()

print("Список слів:", words)
print("Кількість слів:", len(words))`
    }
  ]
};
