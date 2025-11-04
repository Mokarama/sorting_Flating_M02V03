//* Grouping and Aggregating Data

//Scenario: Count every survey and grouph by response


//? input

const surveyResponses=[
    "A",
    "C",
    "B",
    "A",
    "B",
    "B",
    "C",
    "A",
    "B",
    "D",
    "A",
    "C",
    "B",
    "A",    
];
//TODO initiate empty object
//TODO check if the response already exist or not
//TODO if it exists then increment the count
//TODO if not the initialize it with 1

const count = surveyResponses.reduce((table, response)=>{
    if(table[response]){
        table[response]=table[response] + 1;
    }

    else{
        table[response]=1;
    };
    return table;
}, {});

console.log(count);

//niyom-02

const count2 = surveyResponses.reduce((table, response)=>{
    table[response] = (table[response] || 0) + 1;
    return table;
}, {});
console.log(count2);

//? Output
//{ A: 5, C: 3, B:5, D:1}

//Scenario : You have a flat array of sales data , and you need to grouph the sales by category, 
//Catulating the total revenue and the number of items sold for each.

const sales =[
    { category: "Electronics", item: "Laptop", price: 1200, quantity: 1}
]