
// CLASSICAL PROMISE APPROACH

// Creating Promise
const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        const rand = Math.random();
        if(rand > 0.5) {
            resolve(rand);
        } else {
            reject("This number is too small");
        }
    }, 2000)
})

// Using Dot Then Catch Method
myPromise.then((resolvedResponse) => {
    console.log(resolvedResponse);
}).catch((rejectedResoponse) => {
    console.log(rejectedResoponse);
})


// MODIFIED ASYNC-AWAIT APPROACH

// Modified Promise Object as a function to be called after await inside Async Function
function myPromise() {
   return new Promise((resolve, reject) => {
    setTimeout(() => {
      const rand = Math.random();
      if (rand > 0.5) {
        resolve(rand);
      } else {
        reject('This Number is too small');
      }
    }, 2000);
  });
}

// Using Await Inside Try-Catch block
async function result() {
  try {
    const res = await myPromise();
    console.log(res);
  } catch (err) {
    console.log(err);
  }
};

result();
