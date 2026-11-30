// Client-side demo feedback form (no server storage).
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("feedback-form");
    const message = document.getElementById("form-message");
    if (!form || !message) return;
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        message.textContent = "Thank you for your letter. This demo form does not send or save submissions.";
        message.classList.add("is-success");
        form.reset();
    });
});
