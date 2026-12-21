let passengerName = "John Doe";
let passengerAge = 30;
let ticketPrice = 150.0;
let flightNumber = "AB123";
let isPaid = true;
let seat = null;
let priceFromForm = "350";
let totalWithTax = Number(priceFromForm) + 50;
let returnDate;
let route = {
  from: "Kigali",
  to: "Nairobi",
};
console.log(
  "Passenger Name: " + passengerName + ", Type: " + typeof passengerName,
);
console.log(
  "Passenger Age: " + passengerAge + ", Type: " + typeof passengerAge,
);
console.log("Ticket Price: " + ticketPrice + ", Type: " + typeof ticketPrice);
console.log(
  "Flight Number: " + flightNumber + ", Type: " + typeof flightNumber,
);
console.log("Is Paid: " + isPaid + ", Type: " + typeof isPaid);
console.log("Seat: " + seat + ", Type: " + typeof seat);
console.log(
  "Total with Tax: " + totalWithTax + ", Type: " + typeof totalWithTax,
);
console.log("Return Date: " + returnDate + ", Type: " + typeof returnDate);
console.log(
  "Route: " + route.from + " to " + route.to + ", Type: " + typeof route,
);
