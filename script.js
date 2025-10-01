

function personalAssistant(time, weather, dayTypes) {
    // Check the time th user enter
    if (typeof time != "number") {
        return "Invaild time! Time must be a number";
    } else if (time > 23) {
        return "Time can't be more than 23 hours";
    } else if (time < 0) {
        return "Time can't be negative";
    }

    // Use a ternary operator for simple decisions
    let umbrella = (weather === "rainy")
        ? "Bring an umbrella"
        : "No umbrella needed";

    // Returns different messages based on the conditions
    let txtTime = `Time is ${time} | Weather is ${weather} | Type of the day is ${dayTypes} `;


    if (dayTypes === "workday") {
        if (time < 7) {
            txtTime = txtTime + "Not time to work yet";
        } else if (time >= 7 && time < 12) {
            txtTime = txtTime + "Good morning!";
        } else if (time >= 12 && time < 14) {
            txtTime = txtTime + "We are in the afternoon time now";
        } else if (time >= 14 && time < 18) {
            txtTime = txtTime + "It's time to goto home";
        } else {
            txtTime = txtTime + "Good Night!";
        }
    } else if (dayTypes === "weekend" || dayTypes === "holiday") {
        if (time < 7) {
            txtTime = txtTime + "You are still in your home";
        } else if ((time >= 7 && time < 17) && weather === "sunny") {
            txtTime = txtTime + "Free time!"

        }


    } else {
        return "Invalid!";
    }

    txtTime = txtTime + `\n ${umbrella}`;

    return txtTime;



}

console.log(personalAssistant(5, "sunny", "Holiday"));
console.log(personalAssistant(9, "cloudy", "workday"));
console.log(personalAssistant(12, "rainy", "workday"));
console.log(personalAssistant(23, "sunny", "Holiday"));
console.log(personalAssistant(17, "cloudy", "weekend"));
console.log(personalAssistant(16, "rainy", "weekend"));
