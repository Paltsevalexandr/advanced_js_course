



// ================= Часть 2 (задачи 11-20) =================
// Условия те же: обычный <script>, не модуль, без "use strict".
// Запишите в "Ответ:" что выведет каждый console.log.


// ---------- 11. Потеря контекста: деструктуризация и скобки (собеседование) ----------
{
  const user = {
    title: 'Anna',
    say() {
      console.log(this.title);
    }
  };

  const { say } = user;
  say();
  (user.say)();
  (0, user.say)();
  (user.say = user.say)();
}
// Ответ:


// ---------- 12. Класс и потеря контекста (собеседование) ----------
// Подсказка: тело класса всегда работает в строгом режиме.
{
  class Counter {
    constructor() {
      this.count = 0;
    }
    inc() {
      this.count++;
      console.log(this.count);
    }
  }

  const c = new Counter();
  c.inc();
  c.inc();

  const inc = c.inc;
  try {
    inc();
  } catch (e) {
    console.log(e.name);
  }
}
// Ответ:


// ---------- 13. Стрелка в поле класса ----------
{
  class Button {
    title = 'OK';

    onClick = () => {
      console.log('arrow', this.title);
    };

    onHover() {
      console.log('method', this.title);
    }
  }

  const btn = new Button();
  const { onClick, onHover } = btn;

  onClick();
  try {
    onHover();
  } catch (e) {
    console.log(e.name);
  }
}
// Ответ:


// ---------- 14. Цепочка вызовов ----------
{
  const calc = {
    value: 0,
    add(n) {
      this.value += n;
      return this;
    },
    show() {
      console.log(this.value);
    }
  };

  calc.add(5).add(10).show();
  console.log(calc.add(1) === calc);
  calc.show();
}
// Ответ:


// ---------- 15. Вложенные функции: self, bind, стрелка (собеседование) ----------
{
  const obj = {
    title: 'obj',
    run() {
      const self = this;

      function a() {
        console.log(this === window);
      }
      function b() {
        console.log(self.title);
      }
      const c = function () {
        console.log(this.title);
      }.bind(this);
      const d = () => {
        console.log(this.title);
      };

      a();
      b();
      c();
      d();
    }
  };

  obj.run();
}
// Ответ:


// ---------- 16. Колбэк, который вызывают через call ----------
{
  function run(cb) {
    cb.call({ title: 'Run' });
  }

  const user = {
    title: 'User',
    normal() {
      console.log(this.title);
    }
  };
  user.arrow = () => {
    console.log(this.title);
  };

  run(user.normal);
  run(() => user.normal());
  run(user.arrow);
}
// Ответ:


// ---------- 17. Прототипы ----------
{
  function Animal(title) {
    this.title = title;
  }
  Animal.prototype.say = function () {
    console.log(this.title);
  };

  const dog = new Animal('Dog');
  const cat = { title: 'Cat', say: dog.say };

  dog.say();
  cat.say();
  Animal.prototype.say();
}
// Ответ:


// ---------- 18. Конструктор, который что-то возвращает ----------
{
  function A() {
    this.title = 'A';
  }
  function B() {
    this.title = 'B';
    return { title: 'returned' };
  }
  function C() {
    this.title = 'C';
    return 42;
  }

  console.log(new A().title);
  console.log(new B().title);
  console.log(new C().title);
}
// Ответ:


// ---------- 19. Второй аргумент у forEach (thisArg) ----------
{
  const ctx = { title: 'Ctx' };

  [1].forEach(function () {
    console.log('normal', this.title);
  }, ctx);

  [1].forEach(() => {
    console.log('arrow', this.title);
  }, ctx);
}
// Ответ:


// ---------- 20. Со звёздочкой: bind дважды и bind + new (собеседование) ----------
{
  function show() {
    console.log(this.title);
  }

  const a = show.bind({ title: 'A' }).bind({ title: 'B' });
  a();

  const holder = { title: 'C', show: a };
  holder.show();

  const b = show.bind({ title: 'X' });
  new b();
}
// Ответ:


// ================= Часть 1 (задачи 1-10, закомментированы) =================

// // Задачи на this
// //
// // Для каждой задачи напишите в комментарии "Ответ:", что выведет каждый
// // console.log, и только потом проверьте в браузере.
// //
// // Условия: обычный <script> (не модуль), без "use strict".
// // Подключение: <script src="this.js"></script>
// // Каждая задача обёрнута в { }, чтобы имена не пересекались.


// // ---------- 1. Разминка ----------
// {
//   const user = {
//     title: 'Anna',
//     say() {
//       console.log(this.title);
//     }
//   };

//   user.say();
// }
// // Ответ: Anna


// // ---------- 2. Метод в переменной (собеседование) ----------
// {
//   const user = {
//     title: 'Anna',
//     say() {
//       console.log(this.title);
//     }
//   };

//   const say = user.say;
//   say();
// }
// // Ответ: Anna


// // ---------- 3. Вложенный объект ----------
// {
//   const company = {
//     title: 'Acme',
//     team: {
//       title: 'Dev',
//       say() {
//         console.log(this.title);
//       }
//     }
//   };

//   company.team.say();
// }
// // Ответ: Acme // not sure


// // ---------- 4. Стрелка и обычный метод (собеседование) ----------
// {
//   const counter = {
//     count: 10,
//     a() {
//       console.log(this.count);
//     },
//     b: () => {
//       console.log(this.count);
//     }
//   };

//   counter.a(); // 10
//   counter.b(); // undefined
// }
// // Ответ:


// // ---------- 5. var и let на верхнем уровне (собеседование) ----------
// var city = 'Toronto';
// let country = 'Canada';
// {
//   const place = {
//     city: 'Paris',
//     country: 'France',
//     show() {
//       console.log(this.city, this.country);
//     }
//   };

//   place.show(); // Paris, France
//   const show = place.show;
//   show(); // Toronto, Canada
// }
// // Ответ:


// // ---------- 6. Функция внутри метода (собеседование) ----------
// {
//   const group = {
//     title: 'JS',
//     students: ['Ivan', 'Olga'],
//     printFirst() {
//       this.students.forEach(function (student) {
//         console.log(this.title, student);
//       });
//     },
//     printSecond() {
//       this.students.forEach(student => {
//         console.log(this.title, student);
//       });
//     }
//   };

//   group.printFirst(); // JS, Ivan; JS, Olga
//   group.printSecond(); // JS, Ivan; JS, Olga
// }
// // Ответ:


// // ---------- 7. setTimeout (собеседование) ----------
// // Обратите внимание на порядок вывода.
// {
//   const timer = {
//     title: 'timer',
//     start() {
//       setTimeout(this.tick, 0);
//       setTimeout(() => this.tick(), 0);
//       console.log('start', this.title);
//     },
//     tick() {
//       console.log('tick', this.title);
//     }
//   };

//   timer.start();
// }
// // Ответ: start, timer; tick() {...}; tick, timer; 


// // ---------- 8. call, apply, bind (собеседование) ----------
// {
//   function greet(mark) {
//     console.log(this.title + mark);
//   }

//   const cat = { title: 'Cat' };
//   const dog = { title: 'Dog' };

//   greet.call(cat, '!'); // Cat!;
//   greet.apply(dog, ['?']); // Dog?

//   const bound = greet.bind(cat);
//   bound('.'); // Cat.
//   bound.call(dog, '...'); // don't know

//   const pet = { title: 'Fish', greet: bound };
//   pet.greet(';'); // Cat;
// }
// // Ответ:


// // ---------- 9. Конструктор и new ----------
// {
//   function Person(title) {
//     this.title = title;
//     this.say = function () {
//       console.log(this.title);
//     };
//     this.sayArrow = () => {
//       console.log(this.title);
//     };
//   }

//   const bob = new Person('Bob');
//   const kate = { title: 'Kate', say: bob.say, sayArrow: bob.sayArrow };

//   kate.say(); // Kate
//   kate.sayArrow(); // Kate
// }
// // Ответ:


// // ---------- 10. Со звёздочкой (собеседование) ----------
// {
//   const app = {
//     title: 'App',
//     getPrinter() {
//       console.log(this.title);
//       return () => {
//         console.log(this.title);
//       };
//     }
//   };

//   const other = { title: 'Other' };

//   app.getPrinter()(); // App
//   app.getPrinter.call(other).call(app); // App

//   const getPrinter = app.getPrinter;
//   getPrinter().call(app); // App
// }
// // Ответ:
