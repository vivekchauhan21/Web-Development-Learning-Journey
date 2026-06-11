// Problem 1 : bacho k naam ki length k hisab se unhe school houses me banto
let students = ["vivek", "simran", "mayank", "kalpana", "anisha", "anshika", "chauhan", "ravindranath"]
 
let houses = []

for(const student of students){
    if(student.length<6){
        houses.push("Ruby house")
    }
    else if(student.length < 8)
    {
        houses.push("emrald house")
    }
    else if(student.length<12)
    {
        houses.push("saffire house")
    }
    else
    {
        houses.push("Topas house")
    }
    }

    console.log(houses)