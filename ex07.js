function gradeMe(grade) {
	if(grade < 0.33){
        return "NA"
    }
    if(grade > 0.32 && grade < 0.76) {
        return "EC"
    }
    if(grade > 0.65 && grade < 0.75) {
        return "A1"
    }
    if(grade >= 0.75) {
        return "A2"
    }
}

console.log(gradeMe(0.2)); // "NA"
console.log(gradeMe(0.75)); // "A2"
console.log(gradeMe(0.66)); // "A1"
console.log(gradeMe(0.33)); // "EC"