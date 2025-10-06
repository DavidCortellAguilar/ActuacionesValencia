function sendEmail(event) {
    event.preventDefault();

    // Verificar si el usuario ha completado el reCAPTCHA
    const recaptchaResponse = grecaptcha.getResponse();
    if (!recaptchaResponse) {
        alert("Por favor, verifica el reCAPTCHA antes de enviar el mensaje.");
        return;
    }

    let params = {
        username: document.getElementById("username").value,
        phone: document.getElementById("telefono").value,
        email: document.getElementById("email").value,
        projectType: document.getElementById("tipo-proyecto").value,
        msg: document.getElementById("msg").value,
    };

    emailjs.send("service_0jhon8p", "template_szsot9e", params)
        .then(function(response) {
            alert("✅ Mensaje enviado con éxito");
            console.log("SUCCESS", response);
            document.getElementById("contact-form").reset();
            grecaptcha.reset(); // resetea el captcha
        }, function(error) {
            alert("❌ Hubo un error al enviar el mensaje.");
            console.error("FAILED", error);
        });
}

// Asociar la función al formulario
document.getElementById("contact-form").addEventListener("submit", sendEmail);
