// Given an array of student objects, print each student’s name and marks.

// [
//   { name: "John", marks: 85 },
//   { name: "Alice", marks: 90 }
// ]

let stds = [
  { name: "John", marks: 85 },
  { name: "Alice", marks: 90 }
]

// console.log(stds[0].name,'scored',stds[0].marks);
// console.log(stds[1].name, 'scored', stds[1].marks);

for (const el of stds) {
    console.log(el.name,'scored',el.marks);
}
