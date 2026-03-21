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

const PIZZA_PRICES = {
  "Margherita": 7,
  "Caprese": 9,
  "Formaggio": 10,
}

const OPTION_PRICES = {
   "ExtraSauce": 1,
   "ExtraToppings": 2,
}

export function pizzaPrice(pizza, ...extras) {
  let pizzaCost = PIZZA_PRICES[pizza];
  if(extras.length!=0) pizzaCost += calcOptions(extras);
  return pizzaCost;
}

function calcOptions(options){
  if(options.length === 0) return 0;
  const option = options.pop();
  let cost = OPTION_PRICES[option];
  return cost += calcOptions(options);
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
