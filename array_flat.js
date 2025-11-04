

//Nested array flat

const arr=[1, 2, 3,[2,3,[2,4,[3,5,6,[4,6,7]]]]];
const flatArr= arr.flat(Infinity);

console.log(flatArr);

/****************************** */
const tagFromPosts =[
    ["javaScript", "react", "css"],
    ["node", "express"],
    ["css", "html", "react"]
];

const filterTags =new Set(tagFromPosts.flat());
console.log(filterTags)