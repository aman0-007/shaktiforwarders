/*
 * Contact form: checks the fields and the code, then opens the visitor's email
 * app with the enquiry filled in. A static site cannot send email by itself;
 * to send directly, replace openEmail() with a request to a form service.
 */
(() => {
    const CODE_LENGTH = 4;
    const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O or 1/I

    const form = document.getElementById("contactForm");
    const codeBox = document.getElementById("captchaCode");
    const codeInput = document.getElementById("captchaInput");
    let code = "";

    function newCode() {
        code = Array.from({ length: CODE_LENGTH }, () =>
            CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join("");
        codeBox.textContent = code;
        codeInput.value = "";
    }

    function openEmail(data) {
        const subject = `Website enquiry from ${data.get("name")}`;
        const body = [
            `Name: ${data.get("name")}`,
            `Email: ${data.get("email")}`,
            `Telephone: ${data.get("telephone") || "-"}`,
            "",
            data.get("message"),
        ].join("\r\n");

        window.location.href = `mailto:${SITE.enquiryEmail}`
            + `?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault(); // the browser has already checked the required fields

        if (codeInput.value.replace(/\s/g, "").toUpperCase() !== code) {
            alert("Please enter the correct code.");
            newCode();
            codeInput.focus();
            return;
        }

        openEmail(new FormData(form));
        newCode();
    });

    form.addEventListener("reset", newCode);
    codeBox.addEventListener("click", newCode);
    newCode();
})();
