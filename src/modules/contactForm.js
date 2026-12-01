/**
 * Contact Form & Direct Email Copy System
 */

import { getCurrentLang, getTranslations } from "./language.js";

const CONTACT_EMAIL = "mnaufalq1@gmail.com";

export function triggerCopyEmail() {
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const t = getTranslations();

  navigator.clipboard
    .writeText(CONTACT_EMAIL)
    .then(() => {
      if (copyEmailBtn) {
        const originalText = copyEmailBtn.textContent;
        copyEmailBtn.textContent = t.notifEmailCopied || "TERSALIN!";
        copyEmailBtn.style.backgroundColor = "var(--accent)";
        copyEmailBtn.style.color = "white";
        copyEmailBtn.style.borderColor = "var(--accent)";

        setTimeout(() => {
          copyEmailBtn.textContent = originalText;
          copyEmailBtn.style.backgroundColor = "";
          copyEmailBtn.style.color = "";
          copyEmailBtn.style.borderColor = "";
        }, 2000);
      }
    })
    .catch((err) => {
      console.error("Failed to copy text: ", err);
    });
}

export function initContactForm() {
  const form = document.getElementById("contact-form");
  const notification = document.getElementById("form-success-notification");
  const closeNotifBtn = document.getElementById("close-notification");
  const manualMailtoBtn = document.getElementById("manual-mailto-btn");
  const copyEmailBtn = document.getElementById("copy-email-btn");

  if (!form || !notification) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("form-name").value.trim();
    const email = document.getElementById("form-email").value.trim();
    const message = document.getElementById("form-message").value.trim();

    if (!name || !email || !message) return;

    const subjectPrefix =
      getCurrentLang() === "en"
        ? "New Portfolio Inquiry from"
        : "Pesan Portofolio Baru dari";
    const subject = encodeURIComponent(`${subjectPrefix} ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    if (manualMailtoBtn) {
      manualMailtoBtn.href = mailtoUrl;
    }

    try {
      window.location.href = mailtoUrl;
    } catch (err) {
      console.warn("Auto-mailto redirect prevented:", err);
    }

    notification.classList.add("active");
    form.reset();
  });

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", triggerCopyEmail);
  }

  if (closeNotifBtn) {
    closeNotifBtn.addEventListener("click", () => {
      notification.classList.remove("active");
    });
  }
}

