function add() {
    var input = document.getElementById("user-input");
    var list = document.getElementById("namelist");
    var item = document.createElement("li");

    item.textContent = input.value;
    list.append(item);
    input.value = "";
}