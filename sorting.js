//Sort

const numbers= [ 40, 100, 1, 5, 25, 10];
const fruits =["Banana", "Apple", "Cherry", "Date"];

const sortedNumber=numbers.sort((a,b)=> a-b);
console.log(numbers)
console.log(sortedNumber);

// const sortedFruits=fruits.sort((a,b)=> b-a);
const sortedFruits=fruits.sort((a,b)=> a.localeCompare(b))
console.log(sortedFruits)