/* ==========================================================================
   OTAROLA TI - Validación y Envío del Formulario de Contacto
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  if (!contactForm) return;
  const nombreInput = document.getElementById("nombre");
  const telefonoInput = document.getElementById("telefono");
  const correoInput = document.getElementById("correo");
  const servicioInput = document.getElementById("servicio");
  const mensajeInput = document.getElementById("mensaje");
  const sendEmailBtn = document.getElementById("sendEmailBtn");

  function setError(input, errorId, isValid) {
    const errorEl = document.getElementById(errorId);
    if (!isValid) {
      input.classList.add("is-invalid");
      if (errorEl) errorEl.classList.add("visible");
    } else {
      input.classList.remove("is-invalid");
      if (errorEl) errorEl.classList.remove("visible");
    }
    return isValid;
  }

  function validateForm() {
    const vNombre = setError(nombreInput, "errorNombre", nombreInput.value.trim().length >= 3);
    const vTel = setError(telefonoInput, "errorTelefono", telefonoInput.value.trim().replace(/[^0-9]/g, "").length >= 8);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const vCorreo = setError(correoInput, "errorCorreo", emailRegex.test(correoInput.value.trim()));
    const vServicio = setError(servicioInput, "errorServicio", servicioInput.value.trim() !== "");
    const vMensaje = setError(mensajeInput, "errorMensaje", mensajeInput.value.trim().length >= 12);
    return vNombre && vTel && vCorreo && vServicio && vMensaje;
  }

  function getFormattedMessage() {
    return (
      `Hola ${OTAROLA_CONFIG.nombreComercial}, deseo realizar una consulta:%0A%0A` +
      `*Nombre / Empresa:* ${encodeURIComponent(nombreInput.value.trim())}%0A` +
      `*Teléfono:* ${encodeURIComponent(telefonoInput.value.trim())}%0A` +
      `*Correo:* ${encodeURIComponent(correoInput.value.trim())}%0A` +
      `*Servicio o Producto:* ${encodeURIComponent(servicioInput.value.trim())}%0A` +
      `*Detalle:* ${encodeURIComponent(mensajeInput.value.trim())}`
    );
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    window.open(`https://wa.me/${OTAROLA_CONFIG.whatsappNumero}?text=${getFormattedMessage()}`, "_blank", "noopener,noreferrer");
  });

  if (sendEmailBtn) {
    sendEmailBtn.addEventListener("click", () => {
      if (!validateForm()) return;
      const subject = encodeURIComponent(`Consulta Web OTAROLA TI - ${servicioInput.value.trim()}`);
      const body = encodeURIComponent(
        `Nombre / Empresa: ${nombreInput.value.trim()}
Teléfono: ${telefonoInput.value.trim()}
Correo: ${correoInput.value.trim()}
Servicio o Producto: ${servicioInput.value.trim()}

Descripción:
${mensajeInput.value.trim()}`
      );
      window.location.href = `mailto:${OTAROLA_CONFIG.correoComercial}?subject=${subject}&body=${body}`;
    });
  }
});
