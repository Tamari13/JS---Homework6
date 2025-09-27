//Create three functions:

function downloadMovie1(){
  return new Promise ((resolve) => {
    setTimeout(() => { resolve("Movie 1 downloaded")}, 1000);
  })
}

function downloadMovie2(){
  return new Promise ((resolve) => {
    setTimeout(() => { resolve("Movie 2 downloaded")}, 2000);
  })
}

function downloadMovie3(){
  return new Promise ((resolve) => {
    setTimeout(() => { resolve("Movie 3 downloaded")}, 3000);
  })
}

//Write an async function that downloads all three movies one by one (using await for each).
//Print the result of each movie as soon as it finishes.

async function downloadAll() { 

  const firstMovie  = await downloadMovie1();
  console.log(firstMovie);

  const secondMovie  = await downloadMovie2();
  console.log(secondMovie);
  
  const thirdMovie  = await downloadMovie3();
  console.log(thirdMovie);
} 

// downloadAll();

//Write an async function that downloads all three movies at the same time.

async function downloadSameTime() {
  const results = await Promise.all([downloadMovie1(), downloadMovie2(), downloadMovie3()])
  console.log(results);
}

// downloadSameTime();

//Write an async function that starts all three downloads.

async function downloadFirst() {
  const results = await Promise.race([downloadMovie1(), downloadMovie2(), downloadMovie3()])
  console.log(results);
}

// downloadFirst();

//type:

downloadAll()
    .then(()=>downloadSameTime())
    .then(()=>downloadFirst())
