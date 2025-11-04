// const numbers =[1, 3,  5, 7];

// const hasEvenNumber=numbers.some(number=> number %2===0);
// console.log(hasEvenNumber);

/***************************************************** */

const currentUserRoles=["user", "editor", "admin"];

const featureAccessRoles=["admin", "manager"];

const canAccess =currentUserRoles.some((role)=> featureAccessRoles.includes(role));

console.log(canAccess)
