const TICKET_PRICE= 3000;
const TICKET_DISCOUNT= 0.2;
const CURRENCY= 'RWF';
const LUGGAGE_FEE= 500;

let passengerName= 'Adrien';
let isStudent= true;
let extraLuggage= 2;
let luggageFee= 0;
let ticketPrice= TICKET_PRICE;
let totalPrice= ticketPrice + luggageFee;
luggageFee= extraLuggage * LUGGAGE_FEE;
  
if (isStudent) {
  ticketPrice= TICKET_PRICE * (1 - TICKET_DISCOUNT);
  totalPrice= ticketPrice + luggageFee;
}
else {
  totalPrice= ticketPrice + luggageFee;
}
console.log(`Passenger Name: ${passengerName}`);
console.log(`is Student: ${isStudent}`);
console.log(`Extra Luggage: ${extraLuggage}`);
console.log(`Ticket Price : ${TICKET_PRICE} ${CURRENCY}`);
console.log(`Luggage Fee: ${luggageFee} ${CURRENCY}`);
console.log(`Ticket Price: ${ticketPrice} ${CURRENCY}`);
console.log(`Total Price: ${totalPrice} ${CURRENCY}`);
