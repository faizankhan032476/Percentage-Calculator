

function calculate(){
    let num1 = Number(document.getElementById("first").value);
    let num2 = Number(document.getElementById("second").value);
    let percentage = num1 / num2 * 100
    alert("Yout Total Percentage = " +  Math.floor(percentage));
    console.log("percentage = " , Math.floor(percentage));
        num1.value = "";
        num2.value = "";
}
                
