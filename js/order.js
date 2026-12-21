const form = document.querySelector('#order-form');
const service = form.elements.service;
const result = document.querySelector('#order-result');
const confirmedService = document.querySelector('#confirmed-service');
const newOrder = document.querySelector('#new-order');

const serviceId = new URLSearchParams(location.search).get('service');
const initialOption = Array.from(service.options).find(
  (option) => !option.disabled && option.value === serviceId
);

if (initialOption) {
  service.options[0].defaultSelected = false;
  initialOption.defaultSelected = true;
  service.value = initialOption.value;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  confirmedService.textContent = service.selectedOptions[0].textContent;
  form.reset();
  form.hidden = true;
  result.hidden = false;
  newOrder.hidden = false;
  result.focus();
});

newOrder.addEventListener('click', () => {
  result.hidden = true;
  newOrder.hidden = true;
  form.hidden = false;
  form.elements.name.focus();
});

form.querySelector('button[type="submit"]').disabled = false;
