let total = 0;

function addExpense() {
  let date = document.getElementById("date").value;
  let title = document.getElementById("title").value;
  let amount = document.getElementById("amount").value;

  if (date === "" || title === "" || amount === "") {
    alert("Fill all fields");
    return;
  }

  let list = document.getElementById("list");

  let item = document.createElement("li");
  item.innerText = `${date} - ${title} - ₹${amount}`;
  list.appendChild(item);

  total += parseInt(amount);
  document.getElementById("total").innerText = total;

  document.getElementById("title").value = "";
  document.getElementById("amount").value = "";
}