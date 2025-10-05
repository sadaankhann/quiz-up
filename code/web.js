document.querySelector(".menuIconClass").addEventListener("click", (event) => {
    event.stopPropagation();

    const menu = document.querySelector(".menu");
    menu.classList.remove("hidden");

    menu.addEventListener("click", (event) => {

        event.stopPropagation();

    })

    document.addEventListener("click", hideMenu);


})

function hideMenu() {

    const menu = document.querySelector(".menu");
    menu.classList.add("hidden");

    document.removeEventListener("click", hideMenu);

}

var flag = 1;

const passwordStatus = document.querySelector(".passwordStatus")
const password = document.getElementById("passwordId");

passwordStatus.addEventListener("click", ()=>{

    if(flag == 1){

        password.type = "text";
        passwordStatus.textContent = "Hide Password";
        flag = 0;
    }
    else{

        password.type = "password";
        passwordStatus.textContent = "Show Password";
        flag = 1;
    }
    
})

document.querySelector(".signUpClass").addEventListener("click", () => {


    document.querySelector(".loginPage").classList.remove("hidden");
    document.querySelector(".container").style.opacity = 0.4;

})

document.querySelector(".pauseButtonClass").addEventListener("click", function () {

    document.getElementById("singleMouseClick").play();
    document.querySelector(".heroSectionOne").classList.add("hidden");
    document.querySelector(".heroSectionTwo").classList.remove("hidden");
});


document.querySelector(".backButtonClass").addEventListener("click", function () {

    document.getElementById("singleMouseClick").play();
    document.querySelector(".heroSectionTwo").classList.add("hidden");
    document.querySelector(".heroSectionThree").classList.add("hidden");
    document.querySelector(".gameSection").classList.add("hidden");
    document.querySelector(".heroSectionFive").classList.add("hidden");
    document.querySelector(".heroSectionOne").classList.remove("hidden");


});

document.querySelectorAll(".thirdPage").forEach(function (element) {

    element.addEventListener("click", function () {

        document.querySelector(".heroSectionOne").classList.add("hidden");
        document.querySelector(".heroSectionTwo").classList.add("hidden");
        document.querySelector(".heroSectionThree").classList.remove("hidden");
        document.getElementById("singleMouseClick").play();

    });

});

document.querySelector(".backButton2Class").addEventListener("click", function () {

    document.querySelector(".heroSectionThree").classList.add("hidden");
    document.querySelector(".gameSection").classList.add("hidden");
    document.querySelector(".heroSectionFive").classList.add("hidden");
    document.querySelector(".heroSectionOne").classList.add("hidden");
    document.querySelector(".heroSectionTwo").classList.remove("hidden");
    document.getElementById("singleMouseClick").play();

});

// 

const complexityBox = document.querySelectorAll(".easy");

complexityBox.forEach(elements => {

    elements.addEventListener("click", function () {

        complexityBox.forEach(d => {

            d.classList.remove("border");

        });

        elements.classList.add("border");


    });

});

const noOfQuestions = document.getElementById("questionsBar");
const qus = [5, 10, 15, 20, 25, 30];
const questionQuantity = document.getElementById("questionText");

noOfQuestions.addEventListener("input", ()=>{

if(qus.includes(Number(noOfQuestions.value))){

    questionQuantity.textContent = noOfQuestions.value;

}

})


document.querySelector(".goButtonClass").addEventListener("click", () => {

    document.querySelector(".mainContainer").classList.add("hidden");
    document.querySelector(".heroSectionThree").classList.add("hidden");
    document.querySelector(".alert").classList.remove("hidden");
    document.querySelector(".container").classList.add("opacity");
    document.querySelector(".container").classList.add("hidden");
    document.querySelector(".container").classList.add("hidden");

});




// 

let checkLetsPlay = false;
let flag_Riddle = false;
let flag_Riddle_Easy = false;
let valueGet = false;

document.querySelector(".box1").addEventListener("click", () => {

    flag_Riddle = true;
    checkFlag();


});

document.querySelector(".complexityBox1").addEventListener("click", () => {

    flag_Riddle_Easy = true;

});

document.querySelector(".goButtonClass").addEventListener("click", () => {
    valueGet = true;
    checkFlag();
})

document.querySelector(".letsPlayClass").addEventListener("click", () => {

    document.querySelector(".mainContainer").classList.remove("hidden");
    checkLetsPlay = true;
    checkFlag();

});

function checkFlag() {

    if (flag_Riddle == true && flag_Riddle_Easy == true && valueGet == true && checkLetsPlay == true) {

        document.querySelector(".container").classList.remove("hidden");
        document.querySelector(".gameSection").classList.remove("hidden");
        document.querySelector(".alert").classList.add("hidden");
        Easy();

    }

};


let correctAns = "";
let right = 0;
let wrong = 0;
let hasAnswered = false;
let skip = 0;

let timeCount;

let interval;

let val = document.getElementById("questionText").innerText;
let value_ = parseInt(val, 10);
let counter = 1;
let questionNumber = 1;

let seconds = 0;
let minutes = 0;
let hours = 0;

let arrForQuestion_Easy = ["What has to be broken before you can use it?", "I’m tall when I’m young, and I’m short when I’m old. What am I?", "What has a face and two hands but no arms or legs?", "What gets wetter the more it dries?", "What has keys but can’t open locks?", "What comes once in a minute, twice in a moment, but never in a thousand years?", "I speak without a mouth and hear without ears. What am I?", "The more of me you take, the more you leave behind. What am I?", "I’m not alive, but I grow. I don’t have lungs, but I need air. What am I?", "What can fill a room but takes up no space?", "What goes up but never comes down?", "What has one eye but can’t see?", "What is full of holes but still holds water?", "What kind of band never plays music?", "What has legs but doesn’t walk?", "What can travel around the world while staying in the same spot?", "Which word becomes shorter when you add two letters to it?", "What has a neck but no head?", "What invention lets you look right through a wall?", "What gets sharper the more you use it?", "What runs but never walks?", "What can you catch but not throw?", "What comes down but never goes up?", "The more you take from me, the bigger I get. What am I?", "I have cities but no houses, forests but no trees. What am I?", "What kind of tree can you carry in your hand?", "What has a bottom at the top?", "What has hands but can’t clap?", "If you drop me, I’m sure to crack, but give me a smile and I’ll smile back. What am I?", "What begins with T, ends with T, and has T in it?"];

let arrOptiona_Easy = ["Glass", "Tree", "Robot", "Sponge", "Treasure Chest", "Light", "Human", "Memory", "Plant", "Air", "Balloon", "Cyclops", "Net", "Marching band", "Dog", "Stamp", "Small", "Shirt", "Hole", "Blade", "Animal", "Ball", "Balloon", "Hol", "Puzzle", "Oak", "Shoe", "Monkey", "Egg", "Tent"];

let arrOptionb_Easy = ["Egg", "Human", "Clock", "Soap", "Lock Pick", "Sound", "Animal", "Shadow", "Balloon", "Light", "Smoke", "Needle", "Bottle", "Rubber band", "Chair", "Map", "Short", "Bottle", "Mirror", "Pencil", "Man", "Rock", "Rain", "Pit", "Imagination", "Pine", "Legs", "Puppet", "Glass", "Teapot"];

let arrOptionc_Easy = ["Lock", "Candle", "Mirror", "Towel", "Piano", "Letter M", "Echo", "Footsteps", "Fire", "Smell", "Rain", "Camera", "Sponge", "Jazz band", "Table", "Email", "Shrink", "Guitar", "Window", "Mind", "River", "Frisbee", "Kite", "Hole", "Painting", "Palm", "Pants", "Robot", "Mirror", "Tint"];

let arrOptiond_Easy = ["Nut", "Building", "Doll", "Cloth", "Keychain", "Second", "Ghost", "Breath", "Cloud", "Sound", "Age", "Dice", "Bag", "Rock band", "Stool", "Satellite", "Bit", "Rope", "Camera", "Nail", "Wind", "Cold", "Cloud", "Shadow", "Map", "Apple", "Tree", "Clock", "Friend", "Target"];

let correctAnswer = ["Egg", "Candle", "Clock", "Towel", "Piano", "Letter M", "Echo", "Footsteps", "Fire", "Light", "Age", "Needle", "Sponge", "Rubber band", "Table", "Stamp", "Short", "Bottle", "Window", "Mind", "River", "Cold", "Rain", "Hole", "Map", "Palm", "Legs", "Clock", "Mirror", "Teapot"];

const options1 = document.querySelectorAll(".options");

options1.forEach(elements11 => {
    elements11.addEventListener("click", () => {
        if (hasAnswered) return;

        hasAnswered = true;



        if (elements11.textContent.trim() === correctAns.trim()) {
            elements11.classList.add("lightGreen");
            const checkBox = elements11.querySelector(".innerCheckBox");
            if (checkBox) {
                checkBox.innerHTML = `<img src="../asset/check-box (1).png" style="object-fit: cover;" alt="Correct" />`;
            }
            right++;
        } else {
            elements11.classList.add("red");
            const checkBox = elements11.querySelector(".innerCheckBox");
            if (checkBox) {
                checkBox.innerHTML = `<img src="../asset/cross.png" style="object-fit: cover; alt="Wrong" />`;
            }
            wrong++;

            options1.forEach(opt => {

                if (opt.textContent.trim() === correctAns.trim()) {
                    opt.classList.add("lightGreen");
                    const rightCheck = opt.querySelector(".innerCheckBox");
                    if (rightCheck) {
                        rightCheck.innerHTML = `<img src="../asset/check-box (1).png" style="object-fit: cover;" alt="Correct" />`;
                    }

                }

            });
        }

    });

});





function Easy() {

    value_ = parseInt(val, 10);

    showNextQuestion();

    interval = setInterval(() => {
        showNextQuestion();
    }, 10000)


}


function showNextQuestion() {

    if (counter > value_) {
        clearInterval(interval);
        clearInterval(timeCount);
        document.querySelector(".gameSection").classList.add("hidden");
        document.querySelector(".heroSectionFive").classList.remove("hidden");
        return;

    }


    let randomNumber = Math.floor(Math.random() * arrForQuestion_Easy.length);
    correctAns = correctAnswer[randomNumber];

    options1.forEach(opt => {
        opt.classList.remove("lightGreen", "red", "border");
        const checkBox = opt.querySelector(".innerCheckBox");
        if (checkBox) {
            checkBox.innerHTML = "";
        }

        hasAnswered = false;
    });


    document.getElementById("questionCountId").innerHTML = `Q${questionNumber}`;
    document.getElementById("hhh").textContent = arrForQuestion_Easy[randomNumber];
    document.querySelector(".textContent_a_Easy").textContent = arrOptiona_Easy[randomNumber];
    document.querySelector(".textContent_b_Easy").textContent = arrOptionb_Easy[randomNumber];
    document.querySelector(".textContent_c_Easy").textContent = arrOptionc_Easy[randomNumber];
    document.querySelector(".textContent_d_Easy").textContent = arrOptiond_Easy[randomNumber];

    let greenBar = document.querySelector(".greenTimeColor");
    greenBar.classList.remove("hidden");
    greenBar.style.animation = 'none';
    greenBar.offsetHeight;
    greenBar.style.animation = 'timeAnimation 10s linear';

    options1.forEach(opt => opt.classList.remove("border"));

    arrForQuestion_Easy.splice(randomNumber, 1);
    arrOptiona_Easy.splice(randomNumber, 1);
    arrOptionb_Easy.splice(randomNumber, 1);
    arrOptionc_Easy.splice(randomNumber, 1);
    arrOptiond_Easy.splice(randomNumber, 1);
    correctAnswer.splice(randomNumber, 1);


    counter++;
    questionNumber++;

    if (timeCount) {

        clearInterval(timeCount);

    }


    timeCount = setInterval(() => {

        seconds++;


        if (seconds > 59) {

            minutes++;
            seconds = 0;

        };




        document.querySelector(".textNumber3").textContent = "0" + hours + " : " + "0" + minutes + " : " + "0" + seconds;
        document.querySelector(".textNumber1").textContent = right;
        document.querySelector(".textNumber2").textContent = wrong;
        document.querySelector(".textNumber").textContent = parseInt(val, 10);

    }, 1000);


}

document.querySelector(".nextClass").addEventListener("click", () => {

    clearInterval(interval);

    showNextQuestion();

    interval = setInterval(() => {
        showNextQuestion();
    }, 10000)


})

// 

document.querySelector(".saveButtonClass").addEventListener("click", () => {

    html2canvas(document.querySelector(".heroSectionFive")).then(canvas => {

        let link = document.createElement('a');
        link.download = 'score.png';
        link.href = canvas.toDataURL();
        link.click();

    })


})

document.querySelector(".whatsappClass").addEventListener("click", function () {

    const link = "https://subhabakhair.com";
    const message = `Check Out This Link: ${link}`
    const encodedMessage = encodeURIComponent(message);
    const whatsappLink = `https://wa.me/?text=${encodedMessage}`;
    window.open(whatsappLink, '_blank');

});


document.querySelector(".playAgainClass").addEventListener("click", () => {

    document.querySelector(".heroSectionOne").classList.add("hidden");
    document.querySelector(".heroSectionTwo").classList.add("hidden");
    document.querySelector(".heroSectionFive").classList.add("hidden");
    document.querySelector(".gameSection").classList.add("hidden");
    document.querySelector(".heroSectionThree").classList.toggle("hidden");

    correctAns = "";
    right = 0;
    wrong = 0;
    hasAnswered = false;
    skip = 0;

    clearInterval(interval);
    clearTimeout(timeCount);

    val = document.getElementById("numberOfQuestionsId");
    value_ = parseInt(val.value);
    counter = 1;
    questionNumber = 1;

    seconds = 0;
    minutes = 0;
    hours = 0;

    arrForQuestion_Easy = ["What has to be broken before you can use it?", "I’m tall when I’m young, and I’m short when I’m old. What am I?", "What has a face and two hands but no arms or legs?", "What gets wetter the more it dries?", "What has keys but can’t open locks?", "What comes once in a minute, twice in a moment, but never in a thousand years?", "I speak without a mouth and hear without ears. What am I?", "The more of me you take, the more you leave behind. What am I?", "I’m not alive, but I grow. I don’t have lungs, but I need air. What am I?", "What can fill a room but takes up no space?", "What goes up but never comes down?", "What has one eye but can’t see?", "What is full of holes but still holds water?", "What kind of band never plays music?", "What has legs but doesn’t walk?", "What can travel around the world while staying in the same spot?", "Which word becomes shorter when you add two letters to it?", "What has a neck but no head?", "What invention lets you look right through a wall?", "What gets sharper the more you use it?", "What runs but never walks?", "What can you catch but not throw?", "What comes down but never goes up?", "The more you take from me, the bigger I get. What am I?", "I have cities but no houses, forests but no trees. What am I?", "What kind of tree can you carry in your hand?", "What has a bottom at the top?", "What has hands but can’t clap?", "If you drop me, I’m sure to crack, but give me a smile and I’ll smile back. What am I?", "What begins with T, ends with T, and has T in it?"];

    arrOptiona_Easy = ["Glass", "Tree", "Robot", "Sponge", "Treasure Chest", "Light", "Human", "Memory", "Plant", "Air", "Balloon", "Cyclops", "Net", "Marching band", "Dog", "Stamp", "Small", "Shirt", "Hole", "Blade", "Animal", "Ball", "Balloon", "Hol", "Puzzle", "Oak", "Shoe", "Monkey", "Egg", "Tent"];

    arrOptionb_Easy = ["Egg", "Human", "Clock", "Soap", "Lock Pick", "Sound", "Animal", "Shadow", "Balloon", "Light", "Smoke", "Needle", "Bottle", "Rubber band", "Chair", "Map", "Short", "Bottle", "Mirror", "Pencil", "Man", "Rock", "Rain", "Pit", "Imagination", "Pine", "Legs", "Puppet", "Glass", "Teapot"];

    arrOptionc_Easy = ["Lock", "Candle", "Mirror", "Towel", "Piano", "Letter M", "Echo", "Footsteps", "Fire", "Smell", "Rain", "Camera", "Sponge", "Jazz band", "Table", "Email", "Shrink", "Guitar", "Window", "Mind", "River", "Frisbee", "Kite", "Hole", "Painting", "Palm", "Pants", "Robot", "Mirror", "Tint"];

    arrOptiond_Easy = ["Nut", "Building", "Doll", "Cloth", "Keychain", "Second", "Ghost", "Breath", "Cloud", "Sound", "Age", "Dice", "Bag", "Rock band", "Stool", "Satellite", "Bit", "Rope", "Camera", "Nail", "Wind", "Cold", "Cloud", "Shadow", "Map", "Apple", "Tree", "Clock", "Friend", "Target"];

    correctAnswer = ["Egg", "Candle", "Clock", "Towel", "Piano", "Letter M", "Echo", "Footsteps", "Fire", "Light", "Age", "Needle", "Sponge", "Rubber band", "Table", "Stamp", "Short", "Bottle", "Window", "Mind", "River", "Cold", "Rain", "Hole", "Map", "Palm", "Legs", "Clock", "Mirror", "Teapot"];

    document.querySelector(".textNumber3").textContent = "0" + hours + " : " + "0" + minutes + " : " + "0" + seconds;
    document.querySelector(".textNumber1").textContent = right;
    document.querySelector(".textNumber2").textContent = wrong;
    document.querySelector(".textNumber").textContent = parseInt(val, 10);

});