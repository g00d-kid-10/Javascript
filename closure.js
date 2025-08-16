const myPromise = new Promise((resolve, reject) => {
	setTimeout(() => {
		let x = Math.random();
		if(x > 0.5) {
			resolve(x);
		} else {
			reject("Not found");
		}
	}, 3000)
})

myPromise.then((value) => {
	console.log(value);
}).catch((err) => {
	console.log(err);
});