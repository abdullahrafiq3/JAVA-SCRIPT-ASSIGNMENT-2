// ============================================================================
// PART 1: NESTED LOOPS & STRINGS (CHAPTERS 20–25)
// ============================================================================
console.log("================ PART 1: CHAPTERS 20–25 ================");

// Task 20 — Nested for loops
var firstNames = ["Ali", "Bilal"];
var lastNames = ["Raza", "Khan"];

console.log("--- Task 20 ---");
for (var i = 0; i < firstNames.length; i++) {
  for (var j = 0; j < lastNames.length; j++) {
    console.log(firstNames[i] + " " + lastNames[j]);
  }
}

// Task 21 — Changing case
console.log("--- Task 21 ---");
var city = prompt("Task 21: Enter your city or course name (e.g., karachi):") || "karachi";
console.log("Uppercase:", city.toUpperCase());
console.log("Lowercase:", city.toLowerCase());

// Task 22 — Strings: measuring length and extracting parts
console.log("--- Task 22 ---");
var tech = "JavaScript";
console.log("String:", tech);
console.log("Total Length:", tech.length);
console.log("First 4 characters:", tech.slice(0, 4));

// Task 23 — Strings: finding segments
console.log("--- Task 23 ---");
var sentence = "Modern web development relies heavily on JavaScript.";
var targetWord = "JavaScript";
var foundIndex = sentence.indexOf(targetWord);

if (foundIndex !== -1) {
  console.log("'" + targetWord + "' found at index:", foundIndex);
} else {
  console.log("Not found");
}

// Task 24 — Strings: finding a character at a location
console.log("--- Task 24 ---");
var word = "Saylani";
var middleIndex = Math.floor(word.length / 2);

console.log("Word:", word);
console.log("Index 0:", word.charAt(0));
console.log("Middle Index (" + middleIndex + "):", word.charAt(middleIndex));
console.log("Last Character:", word.charAt(word.length - 1));

// Task 25 — Strings: replacing characters
console.log("--- Task 25 ---");
var weatherText = "This is a bad day. Bad weather too.";
console.log("Using replace():", weatherText.replace("bad", "good"));
console.log("Using replaceAll():", weatherText.replaceAll("bad", "good"));

// Mini-Assignment A (Chapters 20–25)
console.log("--- Mini-Assignment A ---");
var rawName = prompt("Mini-Assignment A: Enter your name/text (try 'spam' or extra spaces):") || "   aLi   SPAM  kHan  ";
var cleanedWords = rawName.trim().toLowerCase().split(/\s+/);

for (var k = 0; k < cleanedWords.length; k++) {
  if (cleanedWords[k] === "spam") {
    cleanedWords[k] = "***";
  } else {
    cleanedWords[k] = cleanedWords[k].charAt(0).toUpperCase() + cleanedWords[k].slice(1);
  }
}

var finalFormattedName = cleanedWords.join(" ");
console.log("Clean Output:", finalFormattedName);


// ============================================================================
// PART 2: NUMBERS, MATH & RANDOMNESS (CHAPTERS 26–30)
// ============================================================================
console.log("\n================ PART 2: CHAPTERS 26–30 ================");

// Task 26 — Rounding numbers
console.log("--- Task 26 ---");
var nums = [4.6, 4.2, -2.5];

for (var m = 0; m < nums.length; m++) {
  var n = nums[m];
  console.log(
    "Number: " + n +
    " | round: " + Math.round(n) +
    " | floor: " + Math.floor(n) +
    " | ceil: " + Math.ceil(n)
  );
}

// Task 27 — Generating random numbers
console.log("--- Task 27 ---");
var diceRoll = Math.floor(Math.random() * 6) + 1;
var randomOTP = Math.floor(Math.random() * 100) + 1;

console.log("Dice Roll (1-6):", diceRoll);
console.log("Random OTP/Token (1-100):", randomOTP);

// Task 28 — Converting strings to integers and decimals
console.log("--- Task 28 ---");
var strInt = "45";
var strFloat = "19.99";

var parsedInt = parseInt(strInt);
var parsedFloat = parseFloat(strFloat);

console.log("Addition Result:", parsedInt + parsedFloat);

// Task 29 — Converting strings to numbers, numbers to strings
console.log("--- Task 29 ---");
var convertedNum = Number("120");
var convertedStr = (120).toString();

console.log("Number('120'):", convertedNum, "| typeof:", typeof convertedNum);
console.log("(120).toString():", convertedStr, "| typeof:", typeof convertedStr);

// Task 30 — Controlling the length of decimals
console.log("--- Task 30 ---");
var rawBill = 123.45678;
var formattedBill = rawBill.toFixed(2);
console.log("Formatted Bill (2 decimals):", formattedBill);

// Mini-Assignment B (Chapters 26–30)
console.log("--- Mini-Assignment B ---");
var priceInput = prompt("Mini-Assignment B: Enter item price:") || "499.95";
var qtyInput = prompt("Mini-Assignment B: Enter item quantity:") || "3";

var price = parseFloat(priceInput);
var qty = parseInt(qtyInput);

var subtotal = price * qty;
var discount = subtotal * 0.10; // 10% discount
var tax = (subtotal - discount) * 0.05; // 5% tax
var grandTotal = (subtotal - discount + tax).toFixed(2);
var luckyCoupon = Math.floor(Math.random() * 10) + 1;

console.log("Subtotal:", subtotal.toFixed(2));
console.log("Final Total (after 10% discount & 5% tax): Rs.", grandTotal);
console.log("Your Lucky Coupon Number (1-10):", luckyCoupon);


// ============================================================================
// PART 3: DATES & TIMES (CHAPTERS 31–34)
// ============================================================================
console.log("\n================ PART 3: CHAPTERS 31–34 ================");

// Task 31 — Getting the current date and time
console.log("--- Task 31 ---");
var now = new Date();
console.log("Current Date & Time:", now);

// Task 32 — Extracting parts of the date and time
console.log("--- Task 32 ---");
var currentYear = now.getFullYear();
var currentMonthIndex = now.getMonth();
var dayOfWeek = now.getDay();
var hours = now.getHours();
var minutes = now.getMinutes();

console.log("Year:", currentYear);
console.log("Month Index (0-11):", currentMonthIndex);
console.log("Day of Week (0-6):", dayOfWeek);
console.log("Hours:", hours);
console.log("Minutes:", minutes);

// Task 33 — Specifying a date and time
console.log("--- Task 33 ---");
var targetEvent = new Date("December 25, 2026");
var diffMs = targetEvent.getTime() - now.getTime();
var diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

console.log("Target Date:", targetEvent.toDateString());
console.log("Difference in Milliseconds:", diffMs);
console.log("Days Remaining:", diffDays);

// Task 34 — Changing elements of a date and time
console.log("--- Task 34 ---");
var customDate = new Date();
customDate.setFullYear(2027);
customDate.setMonth(5); // June
customDate.setDate(15);

console.log("Updated Date:", customDate.toDateString());

// Mini-Assignment C (Chapters 31–34)
console.log("--- Mini-Assignment C ---");
var eventMonth = parseInt(prompt("Mini-Assignment C: Enter event month (1-12):")) || 12;
var eventDay = parseInt(prompt("Mini-Assignment C: Enter event day (1-31):")) || 25;

var reminderDate = new Date();
reminderDate.setMonth(eventMonth - 1);
reminderDate.setDate(eventDay);

var yr = reminderDate.getFullYear();
var mn = String(reminderDate.getMonth() + 1).padStart(2, "0");
var dy = String(reminderDate.getDate()).padStart(2, "0");

console.log("Event Date: " + yr + "-" + mn + "-" + dy);


// ============================================================================
// PART 4: FUNCTIONS & SWITCH STATEMENTS (CHAPTERS 35–40)
// ============================================================================
console.log("\n================ PART 4: CHAPTERS 35–40 ================");

// Task 35 — Functions
console.log("--- Task 35 ---");
function greetStudent() {
  console.log("Assalam-o-Alaikum! Welcome to Saylani Web Development Course.");
}
greetStudent();

// Task 36 — Functions: passing them data
console.log("--- Task 36 ---");
function calculateArea(width, height) {
  var area = width * height;
  console.log("Area (" + width + " x " + height + "):", area);
}
calculateArea(10, 5);

// Task 37 — Functions: passing data back from them
console.log("--- Task 37 ---");
function applyDiscount(price, discountPercent) {
  var discountAmount = (price * discountPercent) / 100;
  return price - discountAmount;
}

var finalPrice = applyDiscount(2000, 15);
console.log("Final Discounted Price:", finalPrice);

// Task 38 — Functions: local vs. global variables
console.log("--- Task 38 ---");
var globalInstitution = "Saylani Mass IT Training";

function checkScope() {
  var localBatch = "Batch 12";
  console.log("Inside function (Global):", globalInstitution);
  console.log("Inside function (Local):", localBatch);
}

checkScope();
console.log("Outside function (Global):", globalInstitution);

try {
  console.log(localBatch);
} catch (error) {
  console.log("Outside function (Local) Error:", error.name + " - " + error.message);
}

// Task 39 & Task 40 — switch statements (with default fallback)
console.log("--- Task 39 & 40 ---");
var dayNumber = 3;

switch (dayNumber) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 7:
    console.log("Sunday");
    break;
  default:
    console.log("Invalid day number! Please enter 1 to 7.");
}

// Mini-Assignment D (Chapters 35–40)
console.log("--- Mini-Assignment D ---");

function calculateTotalMarks(m1, m2, m3) {
  return m1 + m2 + m3;
}

function calculatePercentage(obtained, total) {
  return (obtained / total) * 100;
}

function getGradeRemark(percentage) {
  var grade;
  if (percentage >= 80) {
    grade = "A+";
  } else if (percentage >= 70) {
    grade = "A";
  } else if (percentage >= 60) {
    grade = "B";
  } else if (percentage >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  switch (grade) {
    case "A+":
      return "Grade: A+ | Remark: Outstanding Performance!";
    case "A":
      return "Grade: A | Remark: Excellent Work!";
    case "B":
      return "Grade: B | Remark: Good Job, Keep Improving!";
    case "C":
      return "Grade: C | Remark: Satisfactory, Needs More Practice.";
    case "F":
      return "Grade: F | Remark: Failed. Please Retake the Exam.";
    default:
      return "Invalid Grade Data.";
  }
}

var obtainedMarks = calculateTotalMarks(85, 78, 92);
var studentPercentage = calculatePercentage(obtainedMarks, 300);

console.log("Obtained Marks:", obtainedMarks + " / 300");
console.log("Percentage:", studentPercentage.toFixed(2) + "%");
console.log(getGradeRemark(studentPercentage));