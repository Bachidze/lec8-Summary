// 1. let str = “javascript” შენი მიზანია ამოიღო ბოლო ასო

// 2. let text = "Hello world" ამოჭერი მხოლოდ world

// 3. let name = "gio”  გადაიყვანე დიდ ასოებში 

// 4. let first = "Hello" let second = "World” გააერთიანე ეს ორი სტრინგი

// 5. let str  = "   I love js js js   " შენი მიზანია წაშალო თავში და ბოლოში სფეისები da js ჩაანაცვლო javascript-ით


// 1  შენი მიზანია ამოიღო ბოლო ასო

// let str = "javascript"

// let lastChar = str[str.length - 1]
// console.log(lastChar)

// let slicedArr = str.slice(-1)
// console.log(slicedArr)

// let atArr = str.at(-1)
// console.log(atArr)

// let charAt = str.charAt(str.length - 1)
// console.log(charAt)


// 2. ამოჭერი მხოლოდ world

// let text = "Hello world"

// let slicedText = text.slice(6)
// console.log(slicedText)


// let slicedText = text.split(" ")
// console.log(slicedText[1])


// 3.  გადაიყვანე დიდ ასოებში 

// let name = "gio"

// let upperCase = name.toLocaleUpperCase()
// console.log(upperCase)


// 4. let first = "Hello" let second = "World” გააერთიანე ეს ორი სტრინგი

// let first = "Hello" 

// let second = "World"

// let thirdStr = first.concat(" ",second)
// console.log(thirdStr)


// console.log(`${first} ${second}`)

// console.log(first + " " + second)



// 5. let str  = "   I love js js js   " შენი მიზანია წაშალო თავში და ბოლოში სფეისები da js ჩაანაცვლო javascript-ით

// let str  = "   I love js js js   "
// let trimmedArr = str.trim()

// let replace = trimmedArr.replaceAll("js","javascript")
// console.log(replace)



// ARR

// 1. let nums = [1, 2, 3, 4, 5] იპოვე ჯამი 

// 2. let arr = [1,2,2,3,4,4,5] დააბრუნე მხოლოდ უნიკლალურები Set ის დახმარებით

// 3 let students = [
//   {name: "Giorgi", age: 20},
//   {name: "Nika", age: 22},
//   {name: "Ana", age: 19}
// ]

// იპოვე სტუდენტი სახელად ნიკა

// 4. let people = [
//   {name: "Gio", age: 30},
//   {name: "Luka", age: 25},
//   {name: "Ana", age: 28}
// ]

// დაალაგე სტუდენტები ასაკის მიხედვით

// 5.  let sentence = "apple orange apple banana apple orange kiwi" შენი მიზანია ეს სტრინგი გადააქციო მასივად და რედიუსის დახმარებით  დათავლო თითოეული ხილი რამდენჯერ მეორდება

// 6. let arr = [[1,[12,46],4,5,6,7]] დაალაგე ზრდის მიხედვით და დათვალე ჯამი

// 7 let arr = [1,20,90,100,3,3] ყველა გადააქციე 1-იანად ანუ უნდა დააბრუნოს [1,1,1,1,1,1]

// 8 let text = "I love JavaScript and I love coding in JavaScript JavaScript";
// შენი მიზანია გაიგო რომელი მეორდება ყველაზე ხშირად



// 1. let nums = [1, 2, 3, 4, 5] იპოვე ჯამი 


// let nums = [1, 2, 3, 4, 5] 


// let sum = 0
// for(let i =0;i<nums.length;i++){
//     sum += nums[i]
// }
// console.log(sum)

// let sum = nums.reduce((tot,curr) => tot + curr ,0)

// console.log(sum)



// დააბრუნე მხოლოდ უნიკლალურები Set ის დახმარებით


// let arr = [1,2,2,3,4,4,5,5,5,5,5] 
// let unique = []
// for(let i = 0;i<arr.length;i++){
//     if(!unique.includes(arr[i])){
//         unique.push(arr[i])
//     }
// }

// console.log(unique)

// let unique = [...new Set([...arr])]
// console.log(unique)


// 3 let students = [
//   {name: "Giorgi", age: 20},
//   {name: "Nika", age: 22},
//   {name: "Ana", age: 19}
// ]

// იპოვე სტუდენტი სახელად ნიკა

// let students = [
//   {name: "Giorgi", age: 20},
//   {name: "Nika", age: 22},
//   {name: "Ana", age: 19}
// ]


// let findByName = students.find(el => el.name === "Nika")
// console.log(findByName)


// 4. დაალაგე სტუდენტები ასაკის მიხედვით

// let people = [
//   {name: "Gio", age: 30},
//   {name: "Luka", age: 25},
//   {name: "Ana", age: 28}
// ]

// let sortedArr = people.sort((a,b) => a.age - b.age)

// console.log(sortedArr)

//5 let sentence = "apple orange apple banana apple orange kiwi"
//  შენი მიზანია ეს სტრინგი გადააქციო მასივად და რედიუსის დახმარებით  დათავლო თითოეული ხილი რამდენჯერ მეორდება


// let sentence = "apple orange apple banana apple orange kiwi"

// let splittedArr = sentence.split(" ")

// let grouped = splittedArr.reduce((tot,curr) => {
//     if(tot[curr]){
//         tot[curr] += 1
//     }else{
//         tot[curr] = 1
//     }
//     return tot
// },{})

// console.log(grouped)


// 6. let arr = [[1,[12,46],4,5,6,7]] დაალაგე ზრდის მიხედვით და დათვალე ჯამი


// let arr = [[1,[12,46],4,5,6,7]]
// let flattedArr = arr.flat(Infinity)
// let sortedArr = flattedArr.sort((a,b) => a-b)
// let sum =  sortedArr.reduce((tot,curr) => tot + curr ,0)
// console.log(sum)


// 7 let arr = [1,20,90,100,3,3] ყველა გადააქციე 1-იანად ანუ უნდა დააბრუნოს [1,1,1,1,1,1]


// let arr = [1,20,90,100,3,3]

// let tranformToOne = arr.map(el => el = 1)

// console.log(tranformToOne)



// let text = "I love JavaScript and I love coding in JavaScript JavaScript";
// შენი მიზანია გაიგო რომელი მეორდება ყველაზე ხშირად


//  let text = "I love JavaScript and I love coding in JavaScript JavaScript";

// let splittedText = text.split(" ")

// let grouped = splittedText.reduce((tot,curr) => {
//     if(tot[curr]){
//         tot[curr] +=1
//     }else{
//         tot[curr] = 1
//     }
//     return tot
// },{})

// let maxCount = 0
// let maxWord = ""

// for(let word in grouped){
//    if(grouped[word] > maxCount){
//     maxCount = grouped[word]
//     maxWord = word
//    }
// }

// console.log(`ყველაზე ხშირად მეორდება სიტყვა ${maxWord} ${maxCount}-ჯერ`)



// 1.let person = {name: "Giorgi", age: 25, city: "Tbilisi"}
// დააკონსოლე ცალკე key-ს  ცალკე value-ს

// 2 let car = {brand: "BMW", model: "X5"} დაამატე year

// let person = {name: "Giorgi", age: 25, city: "Tbilisi"}

// person.year = 2000

// console.log(person.year)



// 1.let person = {name: "Giorgi", age: 25, city: "Tbilisi"}
// დააკონსოლე ცალკე key-ს  ცალკე value-ს

// let person = {name: "Giorgi", age: 25, city: "Tbilisi"}

// console.log(Object.keys(person))
// console.log(Object.values(person))

// for(let keys in person){
//     console.log(keys)
// }

// for(let values in person){
//     console.log(person[values])
// }



// 3 let products = [
//   {name:"Phone", price: 1200},
//   {name:"Book", price: 40},
//   {name:"Pen", price: 5}
// ];

// იპოვე ისეთი ობიექტი რომლის ფასიც 40-ია

// let products = [
//   {name:"Phone", price: 1200},
//   {name:"Book", price: 40},
//   {name:"Pen", price: 5}
// ];


// let findByPrice = products.find(el => el.price === 40)
// console.log(findByPrice)


// 4 შექმენი კალკულატორის ობიექტი სადაც გექნება დამატება წაშლა გაყოფა და გამრავლება

// let calculator = {
//     initialValue:0,
//     add(num){
//         this.initialValue += num
//          return this
//     },
//     sub(num){
//         this.initialValue -= num
//          return this
//     },
//     mult(num){
//         this.initialValue *= num
//          return this
//     },
//     div(num){
//         this.initialValue /= num
//          return this
//     }
// }

// let sum  = calculator.add(100).sub(20).mult(2).div(2)

// console.log(sum)




// async

// 1)let api =  "https://jsonplaceholder.typicode.com/albums"
// დაფეჩე ეს ეიპიაი და ამოიღე ყველა title





// async function fetchAlbums(API) {
//     let res = await fetch(API)
//     let data = await res.json()
//     let titles = data.map(el => el.title)
//     console.log(titles)
// }
// fetchAlbums("https://jsonplaceholder.typicode.com/albums")



// 2)გააკეთე თაიმერი რომელიც დაითვლის უკუთვლით და რომ მივა 0 ზე გაჩერდება

// let count = 10

// let interval = setInterval(() => {
//     count--
//     console.log(count)
//     if(count <= 0){
//         clearInterval(interval)
//     }
// }, 1000);

//forLoop


// 1)დაწერე ფუნქცია for loop-ის გამოყენებით, რომელიც დაითვლის რამდენჯერ გვხვდება კონკრეტული ასო მოცემულ სტრინგში.

// function countChar(str,char,count){
//     for(let i = 0;i<str.length;i++){
//         if(str[i] === char){
//             count ++
//         }
//     }
//   return count
// }

// console.log(countChar("giiiiorgiiiiii","i",0))


// 2) დაწერე ფუნქცია, რომელიც შეამოწმებს არის თუ არა სტრინგი პალინდრომი
// (ეს სიტყვა თუ იკითხება ერთნაირად ესე იგი პალინდრომია.მაგალითად ana, abba,gig)

// function isPalindrome(str){
//     let reversed = ""
//     for(let i =str.length - 1;i>=0;i--){
//         reversed+=str[i]
//     }
//     return str === reversed
// }

// console.log(isPalindrome("giorgi"))
// console.log(isPalindrome("ana"))
// console.log(isPalindrome("nika"))
// console.log(isPalindrome("abba"))


// function isPalindrome(str){
//     let revrsed = str.split("").reverse().join("")
//     return str === revrsed
// }

// console.log(isPalindrome("giorgi"))
// console.log(isPalindrome("ana"))
// console.log(isPalindrome("nika"))
// console.log(isPalindrome("abba"))


// 3)შექმენი ფუნქცია, რომელიც მიიღებს ორ რიცხვების მასივს, გააერთიანებს მათ, 
//  წაშლის დუბლიკატებს და დაითვლის ჯამს. გამოიყენე მასივის მეთოდები და ლოგიკური ოპერატორები საჭიროებისამებრ.

// function main(arr1,arr2){
//     let combained = arr1.concat(...arr2)
//     let unique = []
//     let sum  = 0
//     for(let i = 0;i<combained.length;i++){
//         if(!unique.includes(combained[i])){
//             unique.push(combained[i])
//             sum += combained[i]
//         }
//     }
//     console.log(sum)
//    return unique
// }

// console.log(main([1,1,1,2,34,5,5,6,21],[1,2,4,4,4,5,1,2]))



// 4)შექმენი ფუნქცია ფაქტორიალის დასათვლელად.

// function factorial(n){
//     let answer = 1
//     for(let i = 1; i <= n;i++){
//         answer *= i
//     }
//     return answer
// }

// console.log(factorial(5))

// 5)Two Sum  - მოძებნე მასივში ის წყვილები, რომელთა ჯამიც უდრის მოცემულ რიცხვს
// ანუ [1,2,3,4,5,6,-7,-8] ამ მასივს და -15 თუ გადავცემთ მან უნდა დააბრუნოს [6,7]

// function twoOfSum(arr,sum){
//     let answer = []
//    for(let i = 0;i<arr.length;i++){
//      for(let j = i + 1;j<arr.length;j++){
//         if(arr[i] + arr[j] === sum){
//             answer.push([i,j])
//         }
//     }
//    }
//    return answer
// }
// console.log(twoOfSum([1,2,3,4,5,6,7,8],7))