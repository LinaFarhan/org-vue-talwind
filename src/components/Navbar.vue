<template>
  <nav class="w-full bg-gray-700 text-white p-4">
    <ul class="flex space-x-8 text-lg font-semibold">
      <li>
        <router-link to="/" class="hover:text-yellow-300">الرئيسية</router-link>
      </li>
      <li>
        <router-link to="{ name: 'About' }" class="hover:text-yellow-300">من نحن</router-link>
      </li>
      <li>
        <router-link to="{ name: 'HealthCare' }" class="hover:text-yellow-300">الخدمات</router-link>
      </li>
      <li>
<router-link to="{ name: 'ContactUs' }"  class="hover:text-yellow-300">تواصل معنا</router-link>
      </li>
    </ul>
  </nav>
</template>
