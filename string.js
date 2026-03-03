const name = "Siam";
const age = 27;
const district = "Gazipur";

const string = `My name is ${name}. I am ${age} years old. I live in ${district}.`;
console.log(string);

const multiline = `I am learning JavaScript.
It is very interesting.
I will become a frontend developer.`;
console.log(multiline);

const price = 150;
const quantity = 3;
const total = `Total price is ${price * quantity} taka.`;
console.log(total);

const productName = "Laptop";
const prices = 50000;
const discount = 10;
const output = `Product: ${productName}
Original Price: ${prices}
Discount: ${discount}%
Final Price: ${prices - (prices * discount) / 100} taka`;
console.log(output);

const user = {
  name: "Siam",
  age: 20,
  skill: "JavaScript",
  experience: 2,
};
const UserProfile = `👤 User Profile
Name: ${user.name}
Age: ${user.age}
Skill: ${user.skill}
Experience: ${user.experience} years`;
console.log(UserProfile);
