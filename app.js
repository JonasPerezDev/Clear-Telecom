document.addEventListener("DOMContentLoaded", () => {
  /* ============================================================
       1. MENU MOBILE
       ============================================================ */
  const btn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const spans = btn?.querySelectorAll("span");

  if (btn && mobileMenu && spans) {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      mobileMenu.classList.toggle("hidden");

      spans[0].classList.toggle("rotate-45");
      spans[0].classList.toggle("translate-y-2");
      spans[1].classList.toggle("opacity-0");
      spans[2].classList.toggle("-rotate-45");
      spans[2].classList.toggle("-translate-y-2");
    });

    const links = mobileMenu.querySelectorAll("a");
    links.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        spans[0].classList.remove("rotate-45", "translate-y-2");
        spans[1].classList.remove("opacity-0");
        spans[2].classList.remove("-rotate-45", "-translate-y-2");
      });
    });
  }

  /* ============================================================
       2. FAQ - ACCORDION
       ============================================================ */
  const accordionHeaders = document.querySelectorAll(".accordion-header");

  accordionHeaders.forEach((header) => {
    header.addEventListener("click", () => {
      const currentContent = header.nextElementSibling;
      const isExpanded = header.getAttribute("aria-expanded") === "true";

      accordionHeaders.forEach((otherHeader) => {
        if (
          otherHeader !== header &&
          otherHeader.getAttribute("aria-expanded") === "true"
        ) {
          otherHeader.setAttribute("aria-expanded", "false");
          otherHeader.nextElementSibling.style.maxHeight = null;
          const icon = otherHeader.querySelector(".accordion-icon");
          if (icon) icon.textContent = "+";
        }
      });

      header.setAttribute("aria-expanded", !isExpanded);
      if (!isExpanded) {
        currentContent.style.maxHeight = currentContent.scrollHeight + "px";
        const icon = header.querySelector(".accordion-icon");
        if (icon) icon.textContent = "-";
      } else {
        currentContent.style.maxHeight = null;
        const icon = header.querySelector(".accordion-icon");
        if (icon) icon.textContent = "+";
      }
    });
  });

  /* ============================================================
       3. CARROSSEL DE DEPOIMENTOS
       ============================================================ */
  const testimonialCarousel = document.querySelector(".testimonial-carousel");
  const dots = document.querySelectorAll(".carousel-dots .dot");
  let currentIndex = 0;

  if (testimonialCarousel && dots.length > 0) {
    function updateCarousel() {
      const card = testimonialCarousel.children[0];
      if (card) {
        const cardWidth = card.offsetWidth + 30;
        testimonialCarousel.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

        dots.forEach((dot, index) => {
          dot.classList.toggle("active", index === currentIndex);
        });
      }
    }

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        currentIndex = index;
        updateCarousel();
      });
    });

    window.addEventListener("resize", updateCarousel);
  }

  /* ============================================================
       4. ANIMAÇÕES AO SCROLL (INTERSECTION OBSERVER)
       ============================================================ */
  const animateElements = document.querySelectorAll('[class*="animate-"]');

  if (animateElements.length > 0) {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animateElements.forEach((el) => observer.observe(el));
  }
});

/* ============================================================
   5. ENVIO WHATSAPP & GOOGLE SHEETS
   ============================================================ */
function enviarWhats(event) {
  event.preventDefault();

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const messageInput = document.getElementById("message");

  if (!nameInput || !emailInput || !phoneInput || !messageInput) {
    console.error("Formulário: campos não encontrados");
    return;
  }

  const nome = nameInput.value.trim();
  const email = emailInput.value.trim();
  const telefoneUser = phoneInput.value.trim();
  const mensagem = messageInput.value.trim();

  // Validações
  if (!nome || !email || !telefoneUser || !mensagem) {
    alert("Por favor, preencha todos os campos!");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("E-mail inválido!");
    return;
  }

  const telefoneDestino = "5512996533314";
  const msgFormatada = encodeURIComponent(
    `Olá, meu nome é ${nome}. ${mensagem}`,
  );
  const url = `https://wa.me/${telefoneDestino}?text=${msgFormatada}`;

  window.open(url, "_blank");

  // Envio para Planilha
  fetch(
    "https://script.google.com/macros/s/AKfycbyvQ_NLeuqFeQX_S-nt7ESz1ut3HlZzQ2lLTeUwOQ2maA_aZRw6CQPAjQJRMqw9H8AxYw/exec",
    {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: nome,
        email: email,
        telefone: telefoneUser,
        mensagem: mensagem,
      }),
    },
  )
    .then(() => {
      console.log("Dados registrados com sucesso");
      nameInput.value = "";
      emailInput.value = "";
      phoneInput.value = "";
      messageInput.value = "";
    })
    .catch((error) => console.error("Erro ao registrar dados:", error));
}
