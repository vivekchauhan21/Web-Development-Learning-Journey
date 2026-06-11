import fs from "fs/promises"
let a = await fs.readFile("vivek.txt");

let b = await fs.writeFile("vivek.txt", "\n\n\n\n\nthis is await write file");

console.log(a.toString(), b)