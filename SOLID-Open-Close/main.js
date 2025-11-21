const amountInput = document.querySelector('#order-amount');
const shippingSelect = document.querySelector('#shipping-type');
const calcButton = document.querySelector('#calc-btn');
const resultEl = document.querySelector('#result');

const formatPrice = value => value.toFixed(2).replace('.', ',') + ' €';

class ShippingMethod {
  calculate(orderAmount) {
    return 0;
  }
}

class StandardShipping extends ShippingMethod {
  calculate(orderAmount) {
    return orderAmount >= 50 ? 0 : 4.99;
  }
}

class ExpressShipping extends ShippingMethod {
  calculate(orderAmount) {
    return orderAmount >= 100 ? 0 : 9.99;
  }
}

class PickupShipping extends ShippingMethod {
  calculate(orderAmount) {
    return orderAmount >= 30 ? 0 : 2.99;
  }
}

const shippingStrategies = {
  standard: new StandardShipping(),
  express: new ExpressShipping(),
  pickup: new PickupShipping(),
};

const calculateShippingCost = (type, amount) => {
  const strategy = shippingStrategies[type];
  return strategy ? strategy.calculate(amount) : 0;
};

calcButton.addEventListener('click', () => {
  const type = shippingSelect.value;
  const amount = Number(amountInput.value) || 0;
  const shippingCost = calculateShippingCost(type, amount);
  resultEl.textContent = 'Frais de livraison : ' + formatPrice(shippingCost);
});
