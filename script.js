function showResult(message, type) {
    let result = document.getElementById("result");
    result.innerText = message;

    result.classList.remove("error", "success");
    result.classList.add(type);
}

function getInput() {
    let str = document.getElementById("inputString").value;

    if (str.trim() === "") {
        showResult("Please enter a string first", "error");
        return null;
    }
    return str.trim();
}

function reverseString() {
    let str = getInput();
    if (str === null) return;

    let reversed = str.split("").reverse().join("");
    showResult("Reversed: " + reversed, "success");
}

function checkPalindrome() {
    let str = getInput();
    if (str === null) return;

    let lowerStr = str.toLowerCase();
    let reversed = lowerStr.split("").reverse().join("");

    if (lowerStr === reversed) {
        showResult("It is a Palindrome", "success");
    } else {
        showResult("Not a Palindrome", "error");
    }
}

function countVowels() {
    let str = getInput();
    if (str === null) return;

    let count = 0;
    for (let i = 0; i < str.length; i++) {
        let ch = str[i].toLowerCase();
        if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
            count++;
        }
    }

    showResult("Vowel Count: " + count, "success");
}

function convertUpper() {
    let str = getInput();
    if (str === null) return;

    showResult(str.toUpperCase(), "success");
}

function convertLower() {
    let str = getInput();
    if (str === null) return;

    showResult(str.toLowerCase(), "success");
}
