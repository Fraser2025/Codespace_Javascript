const math = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const total = math.reduce((a, b) => a + b, 0);
console.log(total);

const math2 = [20, 30, 25, 35, -16, 60, -100];
const total2 = math2.reduce((a, b) => a + b, 0);
const average = total2 / math2.length;
console.log(average);

const math3 = [25, 14, 56, 15, 36, 56, 77, 18, 29, 49];
console.log(Math.min(...math3)); // “…” splits an array into its individual elements where it can then determine the min value. 
console.log(Math.max(...math3)); 

