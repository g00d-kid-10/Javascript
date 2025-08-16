const MyModule = (function() {
  // Private member
  let privateCounter = 0;

  // Private function
  function incrementCounter() {
    privateCounter++;
  }

  // Public members exposed in the returned object
  return {
    increment: function() {
      incrementCounter();
    },
    getCount: function() {
      return privateCounter;
    }
  };
})();

MyModule.increment();
console.log(MyModule.getCount()); // Output: 1
