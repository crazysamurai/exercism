/// <reference path="./global.d.ts" />
//
// @ts-check

/**
 * Determine the price of the pizza given the pizza and optional extras
 *
 * @param {Pizza} pizza name of the pizza to be made
 * @param {Extra[]} extras list of extras
 *
 * @returns {number} the price of the pizza
 */
export function pizzaPrice(pizza, ...extras) {
  let pizzaCost = pizzaTypePrice(pizza);
  if(extras.length!=0) pizzaCost += calcOptions(extras);
  return pizzaCost;
}

function calcOptions(options){
  if(options.length === 0) return 0;
  const option = options.pop();
  let cost = optionTypePrice(option);
  return cost += calcOptions(options);
}

function pizzaTypePrice(pizza){
  switch(pizza){
  case "Margherita": return 7;
  case "Caprese": return 9;
  case "Formaggio": return 10;
  default: return 0;
  }
}

function optionTypePrice(option){
  switch(option){
    case "ExtraSauce": return 1;
    case "ExtraToppings": return 2;
    default: return 0;
  }
}

/**
 * Calculate the price of the total order, given individual orders
 *
 * (HINT: For this exercise, you can take a look at the supplied "global.d.ts" file
 * for a more info about the type definitions used)
 *
 * @param {PizzaOrder[]} pizzaOrders a list of pizza orders
 * @returns {number} the price of the total order
 */
export function orderPrice(pizzaOrders) {
  let total = 0;
  for(let order of pizzaOrders){
    let pizza = order.pizza;
    let extras = order?.extras;
    total += pizzaPrice(pizza, ...extras);
  }
  return total;
}
