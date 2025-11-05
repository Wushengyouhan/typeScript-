function getArea(radius) {
  return Math.PI * radius ** 2;
}

function getCircumference(radius) {
  return 2 * Math.PI * radius;
}

const radius = 5;
console.log(`面积为：${getArea(radius)}， 周长为：${getCircumference(radius)}.`);
