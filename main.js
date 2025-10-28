
// Show Start Quiz Button 

let start = document.querySelector(".startQ");
start.addEventListener("click", function () {

    // When Click Button Show The Content Quiz && Start ,Hidden The Button

    let content = document.querySelector(".content");
    content.style.display = "block";
    start.style.display = "none";

    // Fetch The Data Quiz From (jsonObject.json)

    fetch("jsonObject.json").then((result) => {
        let myData = result.json();
        return myData;
    }).then((myData) => {

        //  Select Some Tags

        let countdownInterval;
        let countdownElement = document.querySelector(".time");
        let countQuestionSpan = document.querySelector("h3:nth-of-type(2) span");
        let countQuestion = 1; //Number Question
        let sum = 0;

        // Create Bubles 

        for (let i = 1; i <= myData.length; i++) {
            let spanPop = document.createElement("span");
            let bubbles = document.querySelector(".bubbles");
            bubbles.appendChild(spanPop);
            spanPop.classList.add("pop");
            spanPop.id = `${i}`;
        }
        //  Current Fun To Show Question && Answers

        current(countQuestion);

        function current(countQuestion) {

            //  CountDown Fun To Time For Question 5 Seconds

            CountDown(5, myData.length);


            if (countQuestion <= myData.length) {

                // Show Number Question in span in head

                countQuestionSpan.innerHTML = `${countQuestion}`;

                // Create Question

                let question = document.querySelector(".Question");
                question.classList.add(`${countQuestion}`);
                let para = document.createElement("p");
                para.textContent = `${myData[countQuestion - 1].title}`;
                question.appendChild(para);

                // Create Answers

                let answers = document.querySelector(".answers");
                answers.classList.add(`${countQuestion}`);

                for (let i = 1; i <= 4; i++) {
                    let answer = document.createElement("div");
                    answer.classList.add("answer");

                    let input = document.createElement("input");
                    input.type = "radio";
                    let label = document.createElement("label");
                    input.id = `answer_${i}`;
                    label.htmlFor = `answer_${i}`;

                    let AllValue = Object.values(myData[countQuestion - 1]);
                    label.textContent = `${AllValue[i]}`;
                    answer.appendChild(input);
                    answer.appendChild(label);
                    answers.appendChild(answer);
                }

                // Cliced One Bubles Just && Add Color To Selected Answer

                let inputs = document.querySelectorAll("input");
                inputs.forEach(function (input) {
                    input.addEventListener("click", function () {
                        let labels = document.querySelectorAll("label");
                        labels.forEach(function (label) {
                            label.classList.remove("color");
                        });
                        inputs.forEach(function (input) {
                            input.checked = false;
                        });
                        input.checked = true;

                        let indexAnswer = Array.from(inputs).indexOf(input);
                        let labelCh = document.querySelector(`.answer:nth-of-type(${indexAnswer + 1}) label`);
                        labelCh.classList.add("color");
                        // If The Answer Righet Add One To Sum
                        if (labelCh.textContent === myData[countQuestion - 1].right_answer) {
                            sum += 1;
                        }
                    });
                });

                // Add Color To Current Bubbles 

                let spansPop = document.querySelectorAll(".bubbles span");
                spansPop.forEach(function (span) {
                    span.classList.remove("popCurrent");
                    let index = Array.from(spansPop).indexOf(span);
                    if (countQuestion === index + 1) {
                        span.classList.add("popCurrent");
                    }
                });
            }

        } // End Current Fun

        // Click send button to next Q.

        let buttonu = document.querySelector(".sendAnswer");
        buttonu.addEventListener("click", function () {
            countQuestion = +countQuestionSpan.innerHTML;

            // If Current Queston The Last

            if (countQuestion === myData.length) {
                event.preventDefault();

                // Show Result Box && Hidden The Content Questions

                let box = document.querySelector(".bottunBox")
                box.style.display = "none";
                let divFinish = document.querySelector(".resultBox");
                divFinish.style.display = "flex";
                divFinish.textContent = `You Finished The Total Sum Queiz = ${sum}/${myData.length} `;

            //  If No 
            } else {

                // Stop The Function countdownInterval To Start From New countdownInterval

                clearInterval(countdownInterval);

                // Show The Next Question , Use The current Fun && Hidden The Current Question To Use hidden Fun
                
                countQuestion = +countQuestionSpan.innerHTML + 1;
                hidden()
                current(countQuestion);
            }
        });

        // CountDown Function
        function CountDown(duration, count) {

            if (countQuestion <= count) {

                let minutes, seconds;

                countdownInterval = setInterval(function () {
                    minutes = parseInt(duration / 60);
                    seconds = parseInt(duration % 60);

                    minutes = minutes < 10 ? `0${minutes}` : minutes;
                    seconds = seconds < 10 ? `0${seconds}` : seconds;

                    countdownElement.innerHTML = `${minutes}:${seconds}`;

                    if (--duration < 0) {

                        clearInterval(countdownInterval);
                        buttonu.click();

                    }
                }, 1000);
            }
        }
        //  Hidden Function
        function hidden() {

            let Questions = document.querySelectorAll(".Question p");
            Questions.forEach(function (Question) {
                Question.style.display = "none";
            });
            let answers = document.querySelectorAll(".answers .answer");
            answers.forEach(function (answer) {
                answer.style.display = "none";
            });
        }
    });
});


