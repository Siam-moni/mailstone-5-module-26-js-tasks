function greetUser(name = "Guest") {
  console.log("Hellow", name);
}
greetUser("Siam");
greetUser();

function multiply(a = 1, b = 1) {
  console.log(a * b);
}
multiply(5, 2);
multiply(4);
multiply();

function favoriteColor(name, color = "Blue") {
  console.log(name, "Likes", color);
}
favoriteColor("Siam", "Red");
favoriteColor("Siam");

function power(base, exponent = 2) {
  console.log(base ** exponent);
}
power(5, 3);
power(4);

function createUser(name, role = "User") {
  console.log(name, "is a", role);
}
createUser("Siam", "Admin");
createUser("Siam");
