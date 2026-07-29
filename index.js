const form = document.getElementById("profileForm");

const cardSection = document.getElementById("cardSection");

const downloadBtn = document.getElementById("downloadBtn");

const cardName = document.getElementById("cardName");
const cardRole = document.getElementById("cardRole");
const cardSkill = document.getElementById("cardSkill");

form.addEventListener("submit", function(e){

    // Prevent page reload
    e.preventDefault();

    // Get input values
    const name = document.getElementById("name").value;
    const role = document.getElementById("role").value;
    const skill = document.getElementById("skill").value;

    // Update profile card
    cardName.textContent = name;
    cardRole.textContent = role;
    cardSkill.textContent = skill;

    // Show card preview
    cardSection.classList.remove("hidden");

    // Show download button
    downloadBtn.classList.remove("hidden");

});

// Print / Save as PDF
downloadBtn.addEventListener("click", function(){

    window.print();

});