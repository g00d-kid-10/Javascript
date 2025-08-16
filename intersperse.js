function *intersperse(a, delim) {
    let first = true;
    let i=0
    let moddel = delim.toString()
    for (const x of a) {
      if (!first) {
        yield moddel[i];
        i++;
      } else {
          first = false;
        }
        yield x;
    }
  }
  
  console.log([...intersperse([1,2,'v'], '&err')]);