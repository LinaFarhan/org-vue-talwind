<template>
  <footer class="bg-gray-800 text-white min-w-screen py-12 mt-12">
    <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
      
      <!-- روابط سريعة -->
      <div>
        <h3 class="text-xl font-bold mb-4">روابط سريعة</h3>
        <ul class="space-y-2">
          <li><router-link to="/" class="hover:underline">الرئيسية</router-link></li>
          <li><router-link to="/projects" class="hover:underline">مشاريعنا</router-link></li>
          <li><router-link to="/about" class="hover:underline">عن المنظمة</router-link></li>
          <li><router-link to="/contact" class="hover:underline">تواصل معنا</router-link></li>
        </ul>
      </div>

      <!-- النشرة البريدية -->
      <div>
        <h3 class="text-xl font-bold mb-4">النشرة البريدية</h3>
        <p class="mb-4">اشترك ليصلك جديدنا:</p>
        <form class="flex flex-col space-y-3">
          <input type="email" placeholder="بريدك الإلكتروني" class="p-2 rounded text-black" />
          <button type="submit" class="bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded">اشترك</button>
        </form>
      </div>

      <!-- التواصل والخريطة -->
      <div>
        <h3 class="text-xl font-bold mb-4">التواصل</h3>
        <p class="mb-2">📍 مديرية المظفر، تعز</p>
        <p class="mb-4">📞 +967 777 777 777</p>
        <div class="rounded-lg overflow-hidden shadow-lg">
          <iframe src="https://www.google.com/maps/embed?pb=..." width="100%" height="200" allowfullscreen="" loading="lazy"></iframe>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>
