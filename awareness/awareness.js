/* =========================================================
   SREC ANTI-DRUG CLUB — AWARENESS MODULE
   Interactive Drug Category Cards
   ========================================================= */

const drugInformation = {
    depressants: {
        icon: "🌙",
        category: "DRUG CATEGORY",
        title: "Depressants",
        description:
            "Depressants are substances that reduce activity in the central nervous system. Some medicines are prescribed for specific medical conditions, but misuse can lead to harmful effects and dependence."
    },

    stimulants: {
        icon: "⚡",
        category: "DRUG CATEGORY",
        title: "Stimulants",
        description:
            "Stimulants increase activity in the central nervous system. Misuse can affect sleep, mood, heart function and overall wellbeing."
    },

    hallucinogens: {
        icon: "🌀",
        category: "DRUG CATEGORY",
        title: "Hallucinogens",
        description:
            "Hallucinogens are substances that can change perception, thoughts and sensory experiences. Their effects can vary greatly and may create significant health and safety risks."
    },

    opioids: {
        icon: "🩺",
        category: "DRUG CATEGORY",
        title: "Opioids",
        description:
            "Opioids are a class of medicines used in healthcare for pain management. Some opioids can cause dependence and serious harm when misused, so they should only be used according to professional medical guidance."
    }
};


/* =========================================================
   DOM ELEMENTS
   ========================================================= */

const drugCards = document.querySelectorAll(".drug-card");

const modal = document.getElementById("drugModal");
const closeModalButton = document.getElementById("closeModal");

const modalIcon = document.getElementById("modalIcon");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");


/* =========================================================
   OPEN MODAL
   ========================================================= */

function openDrugModal(drugType) {

    const drug = drugInformation[drugType];

    if (!drug) {
        return;
    }

    modalIcon.textContent = drug.icon;
    modalCategory.textContent = drug.category;
    modalTitle.textContent = drug.title;
    modalDescription.textContent = drug.description;

    modal.classList.add("active");

    // Prevent background page from scrolling
    document.body.style.overflow = "hidden";

    // Move keyboard focus to close button
    closeModalButton.focus();
}


/* =========================================================
   CLOSE MODAL
   ========================================================= */

function closeDrugModal() {

    modal.classList.remove("active");

    // Restore background scrolling
    document.body.style.overflow = "";
}


/* =========================================================
   CARD CLICK EVENTS
   ========================================================= */

drugCards.forEach((card) => {

    card.addEventListener("click", () => {

        const drugType = card.dataset.drug;

        openDrugModal(drugType);

    });

});


/* =========================================================
   CLOSE BUTTON
   ========================================================= */

closeModalButton.addEventListener("click", closeDrugModal);


/* =========================================================
   CLOSE WHEN CLICKING OUTSIDE MODAL
   ========================================================= */

modal.addEventListener("click", (event) => {

    if (event.target === modal) {
        closeDrugModal();
    }

});


/* =========================================================
   CLOSE WITH ESCAPE KEY
   ========================================================= */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && modal.classList.contains("active")) {
        closeDrugModal();
    }

});
/* =========================================================
   EFFECTS ON HEALTH - EXPAND CARDS
   ========================================================= */

document.querySelectorAll(".health-toggle").forEach(function (button) {

    button.addEventListener("click", function () {

        const card = button.closest(".health-card");

        card.classList.toggle("open");

        if (card.classList.contains("open")) {
            button.firstChild.textContent = "Show less ";
        } else {
            button.firstChild.textContent = "Learn more ";
        }

    });

});