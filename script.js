'use strict';

const btnImperial = document.querySelector('.imperial-btn');
const btnMetric = document.querySelector('.metric-btn');
const imperialBtnWrapper = document.querySelector('.btn--imperial');
const metricBtnWrapper = document.querySelector('.btn--metric');
const imperialSystem = document.querySelector('.imperial-system');
const metricSystem = document.querySelector('.metric-system');
const bmiText = document.querySelector('.BMI');
const healthClassification = document.querySelector('.health-classification');
const bmiRange = document.querySelector('.bmi-range');
const enterYourBmi = document.querySelector('.enter-your-BMI');
const bmiResult = document.querySelector('.BMI-result');

let currentSystem = 'metric';

const calcBMI = function () {
  let height, weight, bmi;

  if (currentSystem === 'metric') {
    height = parseFloat(metricSystem.querySelector('.height-input').value);
    weight = parseFloat(metricSystem.querySelector('.weight-input').value);

    if (!height || !weight || height <= 0 || weight <= 0) {
      enterYourBmi.classList.remove('hidden');
      bmiResult.classList.add('hidden');
      return;
    }

    if (!height || !weight) return;
    bmi = weight / (height / 100) ** 2;
  } else {
    const feet = parseFloat(imperialSystem.querySelector('.imperial-ft').value);
    const inches = parseFloat(
      imperialSystem.querySelector('.imperial-in').value
    );
    const stones = parseFloat(
      imperialSystem.querySelector('.imperial-st').value
    );
    const pounds = parseFloat(
      imperialSystem.querySelector('.imperial-ibs').value
    );
    const totalInches = feet * 12 + inches;
    const totalPounds = stones * 14 + pounds;

    if (!totalInches || !totalPounds || totalInches <= 0 || totalPounds <= 0) {
      enterYourBmi.classList.remove('hidden');
      bmiResult.classList.add('hidden');
      return;
    }

    if (!totalInches || !totalPounds) return;

    bmi = (totalPounds / totalInches ** 2) * 703;
  }

  // Display result
  const roundedBMI = bmi.toFixed(1);
  bmiText.textContent = roundedBMI;

  let classification = '';
  if (bmi < 18.5) {
    classification = 'underweight';
  } else if (bmi < 25) {
    classification = 'healthy weight';
  } else if (bmi < 30) {
    classification = 'overweight';
  } else {
    classification = 'obese';
  }

  healthClassification.textContent = classification;

  // Just an example range. You can customize this logic
  if (currentSystem === 'metric') {
    const idealMin = (18.5 * (height / 100) ** 2).toFixed(1);
    const idealMax = (24.9 * (height / 100) ** 2).toFixed(1);
    bmiRange.textContent = `${idealMin}kgs - ${idealMax}kgs`;
  } else {
    bmiRange.textContent = `Your ideal weight depends on your height`;
  }

  enterYourBmi.classList.add('hidden');
  bmiResult.classList.remove('hidden');
};

// Attach listeners
document
  .querySelectorAll('input')
  .forEach(input => input.addEventListener('input', calcBMI));

const clearInputs = function (system) {
  system.querySelectorAll('input').forEach(input => (input.value = ''));
};

btnMetric.addEventListener('click', function () {
  currentSystem = 'metric';
  btnMetric.style.opacity = 1;
  btnImperial.style.opacity = 0;
  imperialSystem.classList.add('hidden');
  metricSystem.classList.remove('hidden');
  imperialBtnWrapper.classList.remove('active-btn');
  imperialBtnWrapper.classList.add('not-active');
  metricBtnWrapper.classList.remove('not-active');
  metricBtnWrapper.classList.add('active-btn');
  clearInputs(imperialSystem);
  calcBMI();
});

btnImperial.addEventListener('click', function () {
  currentSystem = 'imperial';
  btnImperial.style.opacity = 1;
  btnMetric.style.opacity = 0;
  metricSystem.classList.add('hidden');
  imperialSystem.classList.remove('hidden');
  metricBtnWrapper.classList.remove('active-btn');
  metricBtnWrapper.classList.add('not-active');
  imperialBtnWrapper.classList.remove('not-active');
  imperialBtnWrapper.classList.add('active-btn');
  clearInputs(metricSystem);
  calcBMI();
});
