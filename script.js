var sana = prompt("Sanani kiriting");

var date = new Date(sana);

var tanlov = prompt("Day, Month, Week, Year yoki Minute yozing");

if (tanlov == "Day") {
  alert("Day: " + date.getDay());
}

else if (tanlov == "Month") {
  alert("Month: " + (date.getMonth() + 1));
}

else if (tanlov == "Year") {
  alert("Year: " + date.getFullYear());
}

else if (tanlov == "Minute") {
  alert("Minute: " + date.getMinutes());
}

else if (tanlov == "Week") {
  var hafta = Math.trunc(date.getDate() / 7) + 1;
  alert("Week: " + hafta);
}