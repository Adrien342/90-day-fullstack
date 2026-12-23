const FREE_BAGGAGE_WEIGHT_FOR_ECONOMY_CLASS = 23; // in kg
const FREE_BAGGAGE_WEIGHT_FOR_BUSINESS_CLASS = 32; // in kg
const AMOUNT_PER_EXTRA_KG = 10; // in USD
const MAX_BAGGAGE_WEIGHT = 45; // in kg

let passengerName = "Adrien";
let passengerClass = "economy"; // Example value, can be changed
let baggageWeight = 25; // Example value, can be changed

if (baggageWeight > MAX_BAGGAGE_WEIGHT) {
  console.log(`Baggage weight exceeds the maximum limit of ${MAX_BAGGAGE_WEIGHT} kg.`);
  
}
else if (passengerClass === "economy") {
  if (baggageWeight <= FREE_BAGGAGE_WEIGHT_FOR_ECONOMY_CLASS) {
    console.log(`Passenger ${passengerName} has no extra baggage charges.`);
  } else {
    let extraWeight = baggageWeight - FREE_BAGGAGE_WEIGHT_FOR_ECONOMY_CLASS;
    let extraCharges = extraWeight * AMOUNT_PER_EXTRA_KG;
    console.log(`Passenger ${passengerName} has to pay $${extraCharges} for extra baggage.`);
  }
}
else if (passengerClass === "business") {
  if (baggageWeight <= FREE_BAGGAGE_WEIGHT_FOR_BUSINESS_CLASS) {
    console.log(`Passenger ${passengerName} has no extra baggage charges.`);
  } else {
    let extraWeight = baggageWeight - FREE_BAGGAGE_WEIGHT_FOR_BUSINESS_CLASS;
    let extraCharges = extraWeight * AMOUNT_PER_EXTRA_KG;
    console.log(`Passenger ${passengerName} has to pay $${extraCharges} for extra baggage.`);
  }
}
else {
  console.log("Invalid passenger class. Please enter 'economy' or 'business'.");
}
