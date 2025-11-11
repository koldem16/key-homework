const students = [
    { name: "Aliya", grade: 85 },
    { name: "Rustam", grade: 72 },
    { name: "Dana", grade: 90 },
    { name: "Askar", grade: 78 }
]

let sum = 0

for (let i = 0; i < students.length; i++){
    sum =+ students[i].grade
}
let average = sum / students.length
console.log(average)