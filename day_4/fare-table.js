const ECONOMY_CLASS_PRICE = 350;
const PREMIUM_CLASS_PRICE = 550;
const BUSINESS_CLASS_PRICE = 900;
const DISCOUNT_FROM_3_PASSENGERS = 0.1;
const GROUP_SIZE = 3;
const CURRENCY = "USD";

let numberPassengers = 10;
let classTicket = "economy";
let baseFare;

switch (classTicket) {
  case "economy":
    baseFare = ECONOMY_CLASS_PRICE;
    break;
  case "premium":
    baseFare = PREMIUM_CLASS_PRICE;
    break;
  case "business":
    baseFare = BUSINESS_CLASS_PRICE;
    break;
  default:
    console.log("Invalid class ticket: use economy, premium or business");
}

for (let i = 1; i <= numberPassengers; i++) {
  if (baseFare === undefined) {
    break;
  }
  let totalFare = baseFare * i;
  let discountNote = "";


  if (i >= 3) {
    totalFare = totalFare * (1 - DISCOUNT_FROM_3_PASSENGERS);
    
    discountNote = " (10% discount applied)";
  }
  console.log(` ${i} passenger(s): ${totalFare} ${CURRENCY}${discountNote}`);
}
