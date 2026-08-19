function multiply() {
    let num1 = Number(document.getElementById("n1").value);
    let num2 = Number(document.getElementById("n2").value);

    let result = num1 * num2;

    document.getElementById("result").innerHTML =
        "The Result is " + result;
}