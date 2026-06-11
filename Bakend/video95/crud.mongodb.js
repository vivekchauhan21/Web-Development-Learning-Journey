use("CrudDb")

// db.createCollection("Courses")

// db.Courses.insertOne({
//     name: "Vivek Chauhan",
//     Branch: "CS",
//     Section: "B"
// })

// db.Courses.insertMany([
//     {
//     name: "Aman Verma",
//     Branch: "CS",
//     Section: "A"
// },

// {
//     name: "Rohit Sharma",
//     Branch: "IT",
//     Section: "B"
// },

// {
//     name: "Neha Singh",
//     Branch: "ECE",
//     Section: "C"
// },

// {
//     name: "Priya Mehta",
//     Branch: "CS",
//     Section: "B"
// },

// {
//     name: "Karan Patel",
//     Branch: "ME",
//     Section: "A"
// },

// {
//     name: "Sneha Kapoor",
//     Branch: "IT",
//     Section: "C"
// },

// {
//     name: "Arjun Gupta",
//     Branch: "ECE",
//     Section: "B"
// },

// {
//     name: "Ritika Jain",
//     Branch: "CS",
//     Section: "A"
// },
// ])

// let a = db.Courses.find({Section: "B"})
// console.log(a)
// console.log(a.count())
// console.log(a.toArray())

// let b = db.Courses.findOne({Section: "B"})
// console.log(b)

db.Courses.updateOne({Section: "B"}, {$set:{Section: "B2"}})

let b = db.Courses.deleteOne({Section: "B"})

