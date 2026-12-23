let obj = {
  name: 'foobar',
  getName() {
    console.log(this)
    console.log(this.name);
  }
}
obj.getName();

function foo() {
  return {
    name: 'obj name',
    getName() {
      console.log(this)
      console.log(this.name);
    }
  }
}
let item = foo();
item.getName();

function asdf(obj = this) {
  console.log(obj);
}
asdf();
const abc = {
  asdf,
  getThis() {
    console.log("======================")
    asdf(this);
    asdf.call(this)
  }
}
abc.getThis();
abc.asdf();

const fff = {
  name: 'abc', 
  getThis: () => {
    console.log(this);
  }
}
fff.getThis();



// console.log(this);
let message = "Hello";
let temp = this;
// console.log(this.message)
// console.log(this === temp)
function outer(){
    console.log(this === temp);
    function brand(){
        console.log(this === temp);
        // console.log(message);
    }
    function inner() {
        console.log(message);
    }
    brand();
    // inner();
}
// outer();



// const employees = [
//   { name: "John", department: "IT" },
//   { name: "Sarah", department: "HR" },
//   { name: "Mike", department: "IT" },
//   { name: "Emma", department: "HR" },
//   { name: "David", department: "Finance" }
// ];


// const departments = {};

// employees.forEach(employee => {
//     if(!departments[employee.department]) {
//         departments[employee.department] = [];
//     }
//     departments[employee.department].push(employee.name);
//     // (departments[employee.department] ??= []).push(employee.name);
// });

// console.log(departments);





// // orders.js: order processing module (legacy CommonJS)
// // Run: node orders.js
// //
// // Expected output:
// //   Order service starting (tax 8%)...
// //   Order #1 (alice): 2 item(s)
// //   Order #2 (bob): 1 item(s)
// //   Processed 2 orders, 3 items
// //   Audit: order #1 original $75, final $65
// //   UI re-rendered: cart has 1 item(s)
// //   Confirmation for order #1 sent to alice@example.com
// //   Confirmation for order #2 sent to bob@example.com



// let TAX_RATE = 0.08;
// startService(); // moved function call after variable declaration


// function startService() {
//   console.log(`Order service starting (tax ${TAX_RATE * 100}%)...`);
// }

// // ---------- Creating orders ----------
// const DEFAULT_ORDER = { status: "pending", items: [], customer: null };
// let nextId = 1;

// function createOrder(customer) {
//   return { ...DEFAULT_ORDER, id: nextId++, items: [], customer };
// }

// function addItem(order, item) {
//   order.items.push(item);
// }

// const order1 = createOrder("alice");
// addItem(order1, { name: "Keyboard", price: 50 });
// addItem(order1, { name: "Mouse", price: 25 });

// const order2 = createOrder("bob");
// addItem(order2, { name: "Monitor", price: 200 });

// const orders = [order1, order2];

// for (const order of orders) {
//   console.log(`Order #${order.id} (${order.customer}): ${order.items.length} item(s)`);
// }

// // ---------- Batch processing ----------
// function countItems(order) {
//   let count = 0;
//   for (let i = 0; i < order.items.length; i++) {
//     count++;
//   }
//   console.log('count', count);
//   return count;
// }

// function processAll(orderList) {
//   let processed = 0;
//   let totalItems = 0;
//   for (let i = 0; i < orderList.length; i++) { // added 'let' keyword
//     totalItems += countItems(orderList[i]);
//     processed++;
//   }
//   console.log(`Processed ${processed} orders, ${totalItems} items`);
// }

// processAll(orders);

// // ---------- Coupons ----------
// function orderTotal(order) {
//   return order.items.reduce((sum, item) => sum + item.price, 0);
// }

// function applyCoupon(order, coupon) {
//   console.log(order)
//   let price = orderTotal(order);
//   if (coupon) {
//     price = price - coupon.amount;
//     order.finalPrice = price;
//   }
//   console.log(`Audit: order #${order.id} original $${price}, final $${order.finalPrice}`);
// }

// applyCoupon(order1, { code: "SAVE10", amount: 10 });

// // ---------- Cart state (React/Redux-style) ----------
// let cartState = { items: [] };

// function cartReducer(state, action) {
//   switch (action.type) {
//     case "ADD_ITEM":
//       state.items.push(action.item);
//       return state;
//     default:
//       return state;
//   }
// }

// function dispatch(action) {
//   const nextState = cartReducer(cartState, action);
//   if (nextState !== cartState) {
//     cartState = nextState;
//     console.log(`UI re-rendered: cart has ${cartState.items.length} item(s)`);
//   }
// }

// dispatch({ type: "ADD_ITEM", item: { name: "Headphones", price: 80 } });

// // ---------- Confirmation emails ----------
// function lookupEmail(customer, callback) {
//   // simulates a database call
//   setTimeout(() => callback(`${customer}@example.com`), 50);
// }

// for (var j = 0; j < orders.length; j++) { // changed var to let
//   console.log('j1', j)
//   lookupEmail(orders[j].customer, function (email) {
//     console.log('j2', j)
//     console.log(`Confirmation for order #${orders[j].id} sent to ${email}`);
//   });
// }
