(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Menú móvil
  const burger = document.getElementById("burger");
  const mobileNav = document.getElementById("mobileNav");
  if (burger && mobileNav) {
    burger.addEventListener("click", () => {
      mobileNav.classList.toggle("is-open");
    });
  }

  // Link a Facebook (puedes cambiarlo si deseas)
  const fbLink = document.getElementById("fbLink");
  if (fbLink) {
    fbLink.href = "https://www.facebook.com/brokredmexico/";
    fbLink.target = "_blank";
    fbLink.rel = "noopener";
  }

  // Form lead (landing)
  const leadForm = document.getElementById("leadForm");
  if (leadForm) {
    leadForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(leadForm).entries());

      const subject = encodeURIComponent("Solicitud de asesoría (Brokred)");
      const body = encodeURIComponent(
        `Nombre: ${data.name}\nTeléfono: ${data.phone}\nServicio: ${data.service}\n\nEnviado desde la landing.`
      );

      // Opción rápida: mailto (cambia el correo)
      window.location.href = `mailto:tu_correo@dominio.com?subject=${subject}&body=${body}`;
    });
  }

  // Form contacto
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(contactForm).entries());

      const subject = encodeURIComponent("Contacto desde sitio Brokred");
      const body = encodeURIComponent(
        `Nombre: ${data.name}\nTeléfono: ${data.phone}\nMensaje: ${data.message || "-"}`
      );

      window.location.href = `mailto:tu_correo@dominio.com?subject=${subject}&body=${body}`;
    });
  }
})();
