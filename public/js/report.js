const form = document.getElementById("reportForm");

const typeButtons =
    document.querySelectorAll(".type-btn");

const typeInput =
    document.getElementById("type");

const imageInput =
    document.getElementById("image");

const imagePreview =
    document.getElementById("imagePreview");


// Lost / Found selection

typeButtons.forEach(button => {

    button.addEventListener("click", () => {

        typeButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        typeInput.value =
            button.dataset.type;
    });

});


// Image preview

imageInput.addEventListener("change", () => {

    const file = imageInput.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = event => {

        imagePreview.innerHTML = `
            <img
                src="${event.target.result}"
                class="preview-image">
        `;

    };

    reader.readAsDataURL(file);

});


// Submit

form.addEventListener("submit", async event => {

    event.preventDefault();

    const message =
        document.getElementById("message");

    const submitButton =
        document.querySelector(".submit-btn");

    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";

    const formData =
        new FormData(form);

    try {

        const response =
            await fetch("/api/items", {
                method: "POST",
                body: formData
            });

        const data =
            await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        message.innerHTML = `
            <div class="success-message">
                ✓ Report submitted successfully!
                <br>
                <a href="browse.html">
                    View all reports →
                </a>
            </div>
        `;

        form.reset();

    } catch (error) {

        message.innerHTML = `
            <div class="error-message">
                ${error.message}
            </div>
        `;

    }

    submitButton.disabled = false;
    submitButton.textContent = "Submit Report";

});