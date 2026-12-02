var cart=[{productId:1,productName:"Laptop",price:45000,quantity:1},{productId:2,productName:"Mouse",price:700,quantity:2},{productId:3,productName:"Keyboard",price:1500,quantity:1},{productId:4,productName:"Headphones",price:1200,quantity:1}];
function calculateCart(items){var subtotal=0;for(var i=0;i<items.length;i++){items[i].amount=items[i].price*items[i].quantity;subtotal+=items[i].amount;}var discount=subtotal>=5000?subtotal*0.10:0;console.log(items);console.log("Subtotal:",subtotal,"Discount:",discount,"Final payable:",subtotal-discount);}
calculateCart(cart);
