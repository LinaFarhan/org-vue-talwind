<template>
  <main>
    <section id="connect-us" class="contact-section">
      <h2>تواصل معنا</h2>
      <div class="contact-container">
        <div class="contact-info">
          <p>📍 تعز، اليمن</p>
          <p>📞 123-456-789</p>
          <p>📧 info@example.com</p>
        </div>

        <form class="contact-form" id="contactForm" method="post">
          <input type="text" name="name" placeholder="اسمك" required>
          <input type="email" name="email" placeholder="بريدك الإلكتروني" required>
          <textarea name="message" placeholder="رسالتك..." required></textarea>
          <button type="submit">إرسال</button>
          <p><span id="charCount">0</span> حرف</p>
        </form>
      </div>
    </section>

    <div class="red-cross-image">
      <img src="@/assets/images/contactt.jpeg" alt="الصليب الأحمر - دعم إنساني">
    </div>
  </main>
</template>

<script setup>
</script>
