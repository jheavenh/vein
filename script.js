window.onload = function () {
    displayPoems();
};

function addPoem() {
    let input = document.getElementById("poemInput").value;

    if (input.trim() === "") {
        alert("Enter your poem first");
        return;
    }

    let poems = JSON.parse(localStorage.getItem("poems")) || [];
    poems.push(input);

    localStorage.setItem("poems", JSON.stringify(poems));

    document.getElementById("poemInput").value = "";
    displayPoems();
}

function displayPoems() {
    let poemList = document.getElementById("poemList");
    poemList.innerHTML = "";

    let poems = JSON.parse(localStorage.getItem("poems")) || [];

    poems.forEach((poem, index) => {
        let div = document.createElement("div");
        div.className = "poem";

        div.innerHTML = `
            <p style="white-space:pre-line;">${poem}</p>
            <button class="deleteBtn" onclick="deletePoem(${index})">X</button>
        `;

        poemList.appendChild(div);
    });
}

function deletePoem(index) {
    let poems = JSON.parse(localStorage.getItem("poems")) || [];
    poems.splice(index, 1);

    localStorage.setItem("poems", JSON.stringify(poems));
    displayPoems();}