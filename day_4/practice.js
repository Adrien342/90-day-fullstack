// for (let i = 1; i <=20; i++) {
//   if (i%3 ===0) continue;
//   console.log(i);
// }

let i = 0;
let sum = 0;
while (i <100) {
  i++;
  sum += i;
}
 console.log(sum)
// // Day names with switch
let x= 9;
switch(x) {
  case 1 :
    console.log("Monday")
    break;
  case 2 :
    console.log("Tuesday");
    break;
  case 3 :
    console.log("Wednesday");
    break;
  case 4 :
    console.log("Thursday");
    break;
  case 5 :
    console.log("Friday");
    break;
  case 6 : 
    console.log("Saturday");
    break;
  case 7 :
    console.log("Sunday");
    break;
  default:
    console.log("Invalid day number: use 1 to 7")
}

