const getData1 = new Promise((resolve, reject) => {
  const num = Math.random() * 10;
  console.log('generated num1', num)
  if (num > 1) {
    resolve({ num1: num })
  }
  else {

    reject({ err: 'data is not avaible' })
  }
});
const getData2 = new Promise((resolve, reject) => {
  const num = Math.random() * 10;
  console.log('generated num2', num)
  if (num > 5) {
    resolve({ num1: num })
  }
  else {

    reject({ err: 'data is not avaible' })
  }
});
const getData3 = new Promise((resolve, reject) => {
  const num = Math.random() * 10;
  console.log('generated num3', num)
  if (num > 1) {
    resolve({ num1: num })
  }
  else {

    reject({ err: 'data is not avaible' })
  }
});
const getData4 = new Promise((resolve, reject) => {
  const num = Math.random() * 10;
  console.log('generated num4', num)
  if (num > 1) {
    resolve({ num1: num })
  }
  else {

    reject({ err: 'data is not avaible' })
  }
});
const getData5 = new Promise((resolve, reject) => {
  const num = Math.random() * 10;
  console.log('generated num5', num)
  if (num > 5) {
    resolve({ num1: num })
  }
  else {

    reject({ err: 'data is not avaible' })
  }
});

// Promise.all([getData1, getData2, getData3, getData4, getData5])
//   .then(res => console.log(res))
//   .catch(error=>console.log(error))
// const p1 = Promise.resolve("🍎 Apple");
// const p2 = Promise.resolve("🍌 Banana");
// const p3 = Promise.resolve("🍇 Grape");

// Promise.all([p1, p2, p3])
//   .then(result => {
//     console.log(result);
//   })
//   .catch(error => {
//     console.log("Error:", error);
//   });
const p1 = Promise.resolve("✅ Ok");
const p2 = Promise.reject("❌ Failed");

Promise.all([p1, p2])
  .then(res => console.log(res))
  .catch(err => console.log(err));
