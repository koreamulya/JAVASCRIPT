document.getElementById("calculateBtn")
.addEventListener("click", function () {

    const loanAmount =parseFloat(document.getElementById("loanAmountInput").value);

    const interestRate =parseFloat(document.getElementById("interestRateInput").value);

    const loanTerm =parseFloat(document.getElementById("loanTermInput").value);

    const monthlyInterest =(interestRate / 100) / 12;

    const monthlyPayment =(loanAmount * monthlyInterest * Math.pow(1 + monthlyInterest, loanTerm))/(Math.pow(1 + monthlyInterest, loanTerm) - 1);

    const totalPayment =monthlyPayment * loanTerm;

    const totalInterest =totalPayment - loanAmount;

    document.getElementById("result").innerHTML ="<strong>Monthly Payment:</strong> " + monthlyPayment.toFixed(2) +"<br><br>" +
    "<strong>Total Interest:</strong> " +totalInterest.toFixed(2);

});