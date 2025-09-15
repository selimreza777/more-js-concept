
// // asynchoronus vabe kaj korteche
// function loadData(){

//   console.log('one');
//   console.log('two');
//   fetch('https://jsonplaceholder.typicode.com/users')
//   .then(res=>res.json())
//   .then(data=>console.log('data got'))
//   console.log('Four');
//   console.log('five');
// }

// loadData();


//---- synch e rupantor await use kore 
async function loadData() {
  console.log('one');
  console.log('two');

  // "await" pauses this function until fetch resolves
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  const data = await res.json();
  console.log('data got');

  console.log('Four');
  console.log('five');
}

loadData();

