

function calculate(){
    let num1 = document.getElementById("first").value;
let num2 = document.getElementById("second").value;
let percentage = num1 / num2 * 100
    alert("Yout Total Percentage = " +  Math.floor(percentage));
    console.log("percentage = " , Math.floor(percentage));
}
