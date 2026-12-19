const BASE_FARE = 350;
const CURRENCY = "git USD";
const DISCOUNT_RATE = 0.1;
const GROUP_DISCOUNT_THRESHOLD = 3;

let passengerName = "Adrien";
let destination = "New York";
let passengerCount = 5;
let totalFare = BASE_FARE * passengerCount;
let discountApplied = false;

if (passengerCount >= GROUP_DISCOUNT_THRESHOLD) {
  totalFare = totalFare - (totalFare * DISCOUNT_RATE);
  discountApplied = true;
}

console.log(`Passenger Name: ${passengerName}`);
console.log(`Destination: ${destination}`);
console.log(`Passenger Count: ${passengerCount}`);
console.log(`Discount Applied: ${discountApplied}`);
console.log(`Total Fare: ${CURRENCY} ${totalFare}`);



