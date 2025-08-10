<template>
  <header id="mainHeader" class="fixed top-0 left-0 md:w-full shadow-lg p-6 z-50">
    <nav class="bg-gray-200 opacity-100 shadow-lg p-6 flex justify-between items-center">
      <!-- القائمة الجانبية للجوال -->
      <div class="md:hidden">
        <i class='bx bx-menu'></i>
      </div>

      <!-- الشعار -->
      <div class="flex items-center">
        <img src="@/assets/images/logo.png" alt="شعار المنظمة" class="w-[120px] h-[120px]" />
      </div>

      <!-- الروابط -->
      <ul class="hidden sm:flex gap-5 p-3 text-red-600 font-bold text-xl">
        <li><router-link to="/" class="hover:text-white">الرئيسية</router-link></li>
        <li><router-link to="{ name: 'About' }" class="hover:text-white">عن المنظمة</router-link></li>
        <li><router-link to="{ name: 'HealthCare }" class="hover:text-white">مشاريعنا</router-link></li>
        <li><router-link to="{ name: 'News' }" class="hover:text-white">يحدث الآن</router-link></li>
        <li><router-link to="{ name: 'ContactUs' }" class="hover:text-white">تواصل معنا</router-link></li>
      </ul>

      <!-- أيقونات -->
      <div class="flex items-center gap-4">
        <button class="text-2xl" aria-label="تبديل الثيم">🌙</button>
        <button class="text-2xl" aria-label="بحث">🔍</button>
        <div class="relative">
          <button class="text-3xl" aria-label="إشعارات">🔔</button>
          <span class="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full px-1">0</span>
        </div>
        <button class="bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-lg flex items-center gap-2 hover:bg-red-700 transition">
          تبرع
          <i class='bx bx-donate-heart'></i>
        </button>
      </div>
    </nav>
  </header>
</template>

<script setup>
</script>
