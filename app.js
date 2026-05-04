
let profile = [
  "Egi",           // name
  21,              // age
  true,            // subscription status
  "USA",           // location
  ["soccer", "music"] // hobbies (array inside array)
];


console.log(profile[0]);       // name
console.log(profile[4][1]);    // second hobby


profile[1] = 22;               // update age
profile[4].push("gaming");    // add new hobby


console.log(profile);