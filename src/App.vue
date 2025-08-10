<template>
  <div class="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
    <!-- دمج الهيدر هنا -->
    <Header />

    <!-- المحتوى الرئيسي -->
    <main class="flex-grow container mx-auto px-4 py-6 pt-[150px]"><!-- padding top عشان الهيدر الثابت -->
      <router-view />
    </main>

    <!-- دمج الفوتر هنا -->
    <Footer />
  </div>
</template>

<script setup>
import Header from './components/Header.vue'  ;
import Footer from './components/Footer.vue'  ; 

 </script>