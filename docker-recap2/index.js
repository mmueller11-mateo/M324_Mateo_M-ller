/* global setInterval */
function greet(name) {
  return `Hello ${name}`;
}

console.log(greet("Docker"));

module.exports = { greet };
console.log("changed again");
if (require.main === module) {
  setInterval(() => console.log("running"), 2000);
}
