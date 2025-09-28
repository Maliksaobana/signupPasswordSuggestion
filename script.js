const suggestPassword  = document.getElementById("show-available");
const password = document.getElementById("password");
const strengthOfPassword = document.getElementById("suggest");


let wordNeeded = "abcdefghijklmnopqrstuvwxyz ";
let symbolNeeded = "!%$#@?&_* ";
let capitalLetters = wordNeeded.toUpperCase()
let numbersNeeded = "1234567890 "


let thisWord = wordNeeded.split("");
let symbolWord = symbolNeeded.split("");
let splitCapitalLetters = capitalLetters.split("")
let numberSplit = numbersNeeded.split("")

//let merger = [...thisWord,...symbolWord];



function suggestions(){
    let great = [];
    let skills;

        for(let i=0; i < 26; i++){
            if( i < 26){
                for(let y= thisWord.length - 1; y--;){
            
                let randomvalue = Math.floor(Math.random() * (y +1));

                [thisWord[randomvalue],thisWord[y]] = [thisWord[y],thisWord[randomvalue]]

                
                }
                    for(let s= symbolWord.length - 1; s--;){
                
                    let randomvalue = Math.floor(Math.random() * (s + 1));

                    [symbolWord[randomvalue],symbolWord[s]] = [symbolWord[s],symbolWord[randomvalue]]

                    }
                        for(let c= splitCapitalLetters.length - 1; c--;){
                    
                        let randomvalue = Math.floor(Math.random() * (c + 1));

                        [splitCapitalLetters[randomvalue],splitCapitalLetters[c]] = [splitCapitalLetters[c],splitCapitalLetters[randomvalue]]

                        }
                            for(let n= symbolWord.length - 1; n--;){
                        
                            let randomvalue = Math.floor(Math.random() * (n + 1));

                            [numberSplit[randomvalue],numberSplit[n]] = [numberSplit[n],numberSplit[randomvalue]]

                            }/* if i is less than 12 sort using fisher yates and then destructure */
                

                great.push(splitCapitalLetters[i],thisWord[i],symbolWord[i],numberSplit[i])  // after that then push thisword into the array while using [i] to iterate 
            }


        }

        skills = great.slice(0,14)

        for(let pas= skills.length - 1; pas--;){
            
            let randomvalue = Math.floor(Math.random() * (pas + 1));

            [skills[randomvalue],skills[pas]] = [skills[pas],skills[randomvalue]]

        }
    
    document.querySelector("dialog").showModal()

    document.querySelector(".passWordshow").textContent = skills.join('')//display the password

    document.querySelector(".fa-check").addEventListener("click", ()=>{
        password.value = document.querySelector(".passWordshow").textContent;
        document.getElementById("confirm").value = document.querySelector(".passWordshow").textContent;
    })


}

suggestPassword.addEventListener("click", suggestions)

document.getElementById("btn").addEventListener("click", ()=>{
    if(password.value !== document.getElementById("confirm").value){
         document.querySelector(".use").style.display = "block";
          document.querySelector(".use").style.color = "red";
        document.querySelector(".use").textContent = "incorrect password"
    }
})