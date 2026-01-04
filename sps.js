let form = document.getElementById("form");
let popo = document.getElementById("pop");
let usernnnn = document.getElementById("username");

let username = "";

form.addEventListener("submit", (e) =>
{
    e.preventDefault();
    popo.classList.add("transform");
    username = form.name.value;
    usernnnn.innerText = `${username}`;
});


let choices = document.querySelectorAll(".choice");
let message = document.getElementById("msg");

let userscore = document.getElementById("uswin");
let computerscore = document.getElementById("cowin");

let uwin = 0;
let cwin = 0;

function showWinner(winner, cc, uc)
{
    if(winner == true)
    {
        console.log("You are Winner");
        message.innerText = `You Winn !!! Your ${uc} beats computer's ${cc}`;
        uwin += 1;
        userscore.innerText = `${uwin}`; 
        message.style.backgroundColor = "#2e7d32";
    }
    else{
        console.log("Kirtan is winner");
        message.innerText = `Kirtan Winn !!! Kirtan's ${cc} beats your ${uc}`;
        cwin += 1;
        computerscore.innerText = `${cwin}`; 
        message.style.backgroundColor = "#c62828";
    }
};

function gameTied(cc, uc)
{
    message.innerText = `Tied !!! Your Choice ${uc} = Kirtan's Choice ${cc}`;
    message.style.backgroundColor = "#1565c0";
    message.style.color = "white";
};

function computersChoice()
{
    let compChoice = ["stone", "paper", "scissor"];
    let randomIndex = Math.floor(Math.random() * 3);
    return compChoice[randomIndex];
};

function playgame(uc)
{
    let cc = computersChoice();

    let userwin = true;

    if(uc === cc)
    {
        gameTied(cc, uc);
    }
    else
    {
        if(uc === "stone") // paper, scissor
        {
            userwin = cc === "paper" ? false : true;
        }
        else if(uc === "paper") //stone, scissor
        {
            userwin = cc === "scissor" ? false : true;
        }
        else if(uc === "scissor") // paper, stone
        {
            userwin = cc === "stone" ? false : true;
        }
        showWinner(userwin, cc, uc);
    }
};

choices.forEach((choice) =>
{
    choice.addEventListener("click", () =>
    {
        let choiceid = choice.getAttribute("id");
        playgame(choiceid);
    })
});

document.getElementById("endGameBtn").addEventListener("click", () => {
    if(confirm("Are you sure you want to end the game?")) {
        window.location.reload();
    }
});


