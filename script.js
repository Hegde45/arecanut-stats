document.getElementById("currentPrice")
.innerText = "₹" + arecanutData.currentPrice + "/kg";

document.getElementById("prediction")
.innerText = "₹" + arecanutData.prediction + "/kg";

const insightsList = document.getElementById("insights");

arecanutData.insights.forEach(i => {

const li = document.createElement("li");
li.innerText = i;
insightsList.appendChild(li);

});

const ctx = document.getElementById("trendChart");

new Chart(ctx, {

type: "line",

data: {

labels: arecanutData.months,

datasets: [{
label: "Price ₹/kg",
data: arecanutData.history,
borderColor: "green",
fill: false
}]

}

});

document.getElementById("shareLink").value =
window.location.href;

function copyLink(){

navigator.clipboard.writeText(
document.getElementById("shareLink").value
);

alert("Link copied!");

}