const lessonData = {
  title: "Python — Задачи",
  topic: "Модули",
  footer: "Интерактивные задачи по Python",
  tasks: [
    {
      id: "task1",
      title: "Завдання 1",
      conditions: [
        "Імпортуйте модуль <code>math</code>.",
        "Дано додатне число <code>x</code>. Напишіть програму, яка обчислює та виводить квадратний корінь із <code>x</code>, округлений вниз (<code>math.floor</code>) і вгору (<code>math.ceil</code>)."
      ],
      solution: `import math

x = float(input())
root = math.sqrt(x)
print("Корінь:", root)
print("Вниз:", math.floor(root))
print("Вгору:", math.ceil(root))`
    },
    {
      id: "task2",
      title: "Завдання 2",
      conditions: [
        "Використовуючи <code>from math import pi</code>, обчисліть площу круга та довжину кола за заданим радіусом <code>r</code>.",
        "Виведіть результати, округливши до 2 знаків після коми."
      ],
      solution: `from math import pi

r = float(input())
area = pi * r ** 2
length = 2 * pi * r
print(f"Площа: {area:.2f}")
print(f"Довжина кола: {length:.2f}")`
    },
    {
      id: "task3",
      title: "Завдання 3",
      conditions: [
        "Імпортуйте модуль <code>random</code>.",
        "Напишіть програму, яка імітує підкидання грального кубика 5 разів (випадкове число від 1 до 6 включно) та виводить результати в один рядок."
      ],
      solution: `import random

for _ in range(5):
    print(random.randint(1, 6), end=" ")`
    },
    {
      id: "task4",
      title: "Завдання 4",
      conditions: [
        "Імпортуйте функцію <code>choice</code> з модуля <code>random</code>.",
        "Дано список кольорів: <code>['червоний', 'зелений', 'синій', 'жовтий', 'чорний']</code>. Напишіть програму, яка випадково вибирає один колір і виводить його на екран."
      ],
      solution: `from random import choice

colors = ['червоний', 'зелений', 'синій', 'жовтий', 'чорний']
print(choice(colors))`
    },
    {
      id: "task5",
      title: "Завдання 5",
      conditions: [
        "Імпортуйте модуль <code>datetime</code> з псевдонімом <code>dt</code>.",
        "Напишіть програму, яка виводить поточний рік, місяць і день у форматі <code>ДД.ММ.РРРР</code>."
      ],
      solution: `import datetime as dt

today = dt.date.today()
print(f"{today.day:02d}.{today.month:02d}.{today.year}")`
    },
    {
      id: "task6",
      title: "Завдання 6 (власний модуль)",
      conditions: [
        "Створіть власний модуль <code>greetings.py</code> із функцією <code>say_hello(name)</code>, яка повертає рядок <code>«Привіт, {name}!»</code>.",
        "У файлі <code>main.py</code> імпортуйте цей модуль, запитайте ім'я користувача та виведіть привітання."
      ],
      solution: `# --- Файл greetings.py ---
def say_hello(name):
    return f"Привіт, {name}!"

# --- Файл main.py ---
import greetings

user_name = input("Введіть ім'я: ")
print(greetings.say_hello(user_name))`
    },
    {
      id: "task7",
      title: "Завдання 7 (власний модуль)",
      conditions: [
        "Створіть модуль <code>geometry.py</code> із двома функціями: <code>rect_area(a, b)</code> (площа прямокутника) та <code>rect_perimeter(a, b)</code> (периметр прямокутника).",
        "У файлі <code>main.py</code> імпортуйте обидві функції за допомогою <code>from geometry import ...</code>, введіть сторони <code>a</code> і <code>b</code> та виведіть площу і периметр."
      ],
      solution: `# --- Файл geometry.py ---
def rect_area(a, b):
    return a * b

def rect_perimeter(a, b):
    return 2 * (a + b)

# --- Файл main.py ---
from geometry import rect_area, rect_perimeter

a = float(input("a = "))
b = float(input("b = "))
print("Площа:", rect_area(a, b))
print("Периметр:", rect_perimeter(a, b))`
    },
    {
      id: "task8",
      title: "Додаткове завдання (власний модуль)",
      conditions: [
        "Створіть модуль <code>converter.py</code> із функціями <code>c_to_f(c)</code> (переведення з Цельсія у Фаренгейт: <code>c * 9/5 + 32</code>) та <code>f_to_c(f)</code> (навпаки: <code>(f - 32) * 5/9</code>).",
        "Додайте у файл <code>converter.py</code> блок <code>if __name__ == '__main__':</code> для перевірки функцій при прямому запуску модуля.",
        "<em>Примітка: У файлі <code>main.py</code> імпортуйте модуль під псевдонімом <code>conv</code> та протестуйте обидві функції — тестовий блок із <code>converter.py</code> не має виконуватись.</em>"
      ],
      solution: `# --- Файл converter.py ---
def c_to_f(c):
    return c * 9 / 5 + 32

def f_to_c(f):
    return (f - 32) * 5 / 9

if __name__ == "__main__":
    print("Тест: 0°C =", c_to_f(0), "°F")
    print("Тест: 32°F =", f_to_c(32), "°C")

# --- Файл main.py ---
import converter as conv

temp_c = float(input("Температура в °C: "))
print(f"У Фаренгейтах: {conv.c_to_f(temp_c):.1f}°F")`
    }
  ]
};