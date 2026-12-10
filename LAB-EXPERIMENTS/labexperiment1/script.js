const registrationForm = document.querySelector("#registration-form");
const formStatus = document.querySelector("#form-status");
const eventSelect = document.querySelector("#event-choice");

// Select the matching event when someone clicks an event's registration link.
document.querySelectorAll("[data-event]").forEach((link) => {
    link.addEventListener("click", () => {
        eventSelect.value = link.dataset.event;
    });
});

// Show a confirmation when the form is submitted.
registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!registrationForm.checkValidity()) {
        registrationForm.reportValidity();
        formStatus.textContent = "Please complete all required fields.";
        return;
    }

    const formData = new FormData(registrationForm);
    const studentName = formData.get("fullName").trim();

    formStatus.textContent =
        `Thank you, ${studentName}! Your demo registration has been received.`;

    registrationForm.reset();
});