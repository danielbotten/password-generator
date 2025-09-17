const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]

const charNum = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]

const charSymb = ["~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];

function generatePasswords() {
    let passEls = [document.getElementById("password1"),
                    document.getElementById("password2")]   
    for (let j = 0; j < passEls.length; j++){
    let password = ""
        for (let i = 0; i < 15; i++){
            let getRandom = Math.floor(Math.random()*characters.length)
            password += characters[getRandom]
            }
        passEls[j].textContent = password
        } 
    } 

function copyPassword() {
  let text = document.querySelector(".password").textContent
  if (!text) return;
  navigator.clipboard.writeText(text)
  alert("Passord kopiert!")
  }


