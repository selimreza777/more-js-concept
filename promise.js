const getData1 = new Promise((resolve, reject) => {
  const num1 = Math.random() * 10;
  console.log('generated num1', num)
  if (num > 5) {
    resolve({ num: num })
  }
  else {

    reject({ err: 'data is not avaible' })
  }
});
getData
  .then(data => console.log(data))
  .catch(error => console.log(error))
