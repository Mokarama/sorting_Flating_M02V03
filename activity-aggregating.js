//calculating the total revenue and the number of items sold for each.

const sales=[
    { category: "Electronics", item: "Laptop", price: 1200, quantity: 1},
    { category: "Books", item: "Js basics", price:30, quantity: 2},
    { category: "Electronics", item: "Mouse", price: 25, quantity: 2},
    { category: "Home", item: "Chair", price: 150, quantity: 1},
    { category: "Books", item: "React deep dive", price: 50, quantity: 1},
    { category: "Electronics", item: "Keyboard", price: 80, quantity: 1},
];

//TODO Init empty obj
//TODO init obj category
//TODO calculate the revenue

const totalSalesByCategory=sales.reduce((table, sale)=>{
    const { category, price, quantity}=sale;
    table[category]={
        totalRevenue: 0,
        itemCount: 0,
    }
    return table;
}, {})
console.log(totalSalesByCategory);


//?Output
// {
//   Electronics: { 
//     totalRevenue: 1330,
//     totalItems: 4
//  },
//   Books: {
//      totalRevenue: 110, 
//      totalItems: 3
//      },
//   Home: { 
//     totalRevenue: 150, 
//     totalItems: 1 
// }
// }