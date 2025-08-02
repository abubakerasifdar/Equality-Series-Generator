// 25 line of code 15 line is logical and other 10 line is general line 

document.addEventListener("keydown", (e) => {
    if (e.key == "Enter") {
        myFunction();

    }
})
function myFunction() {
    let input = Number(document.getElementById('input').value);
    let result = "";
    let series = '';
    let sum = '';
    let addition = 0;
     for(i=1; i<=input; i++){
       sum += "+" + i;
       console.log(sum, "main sum hon ");
       addition += i;
       console.log(addition, "main addition hon");
       series+=  sum + "=" + addition + "," + "<br>"
       console.log(series, "main series hon ");
    }
    result = series
    document.getElementById('output').style.display = "flex";
    document.getElementById('output').innerHTML = result;
}