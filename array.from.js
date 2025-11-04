//Array.from()

// const arr =Array.from({ length: 5}).fill(0);  //0, " ", null diye fill korte pari

const arr=Array.from([1,2,3], (value, i)=> value * value);
console.log(arr);

/***************************** */
const range= (start, stop, step)=>
    Array.from(
        {length: Math.ceil((stop - start) / step)},
        (_,i)=>start + i * step
    );

    console.log(range(1, 11, 2));

  

