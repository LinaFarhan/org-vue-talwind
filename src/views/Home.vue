<template>
  <main class="pt-32">
    <!-- صورة الخلفية -->
    <section class="relative h-screen overflow-hidden">
      <img src="@/assets/images/background.webp" alt="اطفاء الحرائق" class="w-full object-cover opacity-80" />
    </section>

    <!-- من نحن -->
    <section class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-8 px-4">
      <div>
        <img src="@/assets/images/about us.jpeg" alt="من نحن" class="w-full h-[300px] object-cover rounded-lg" />
      </div>
      <div class="bg-amber-200 p-8 rounded-xl shadow-md">
        <h1 class="text-4xl font-bold text-red-600 mb-4">من نحن</h1>
        <p class="text-gray-700 text-lg">
          منظمة إنسانية عالمية تقدم الرعاية والدعم للأفراد المحتاجين، وتسعى إلى تحقيق التنمية المستدامة وبناء مستقبل أكثر رحمة وعدالة.
        </p>
      </div>
    </section>

    <!-- المشاريع -->
    <section class="px-4">
      <h2 class="text-4xl font-bold text-red-600 text-center mb-8">مشاريعنا</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="bg-amber-200 p-4 rounded-lg shadow-lg hover:scale-105 transition">
          <img src="@/assets/images/learn.jpeg" alt="التعليم" class="w-full h-[200px] object-cover rounded-lg mb-4" />
          <h3 class="text-2xl font-semibold mb-2">دعم التعليم</h3>
          <p>نقدم صفوفًا دراسية متنقلة للأطفال في المناطق المتضررة.</p>
        </div>
        <div class="bg-amber-200 p-4 rounded-lg shadow-lg hover:scale-105 transition">
          <img src="@/assets/images/about.jpg" alt="مياه نظيفة" class="w-full h-[200px] object-cover rounded-lg mb-4" />
          <h3 class="text-2xl font-semibold mb-2">مياه نظيفة</h3>
          <p>نوفر حلولاً مستدامة لتنقية المياه.</p>
        </div>
        <div class="bg-amber-200 p-4 rounded-lg shadow-lg hover:scale-105 transition">
          <img src="@/assets/images/clinic.jpg" alt="عيادات متنقلة" class="w-full h-[200px] object-cover rounded-lg mb-4" />
          <h3 class="text-2xl font-semibold mb-2">عيادات متنقلة</h3>
          <p>نقل الخدمات الطبية إلى المجتمعات المحرومة.</p>
        </div>
      </div>
    </section>

    <!-- الشهادات -->
    <section class="mt-12 px-4 text-center">
      <h2 class="text-4xl font-bold text-red-600 mb-8">شهادات المستفيدين</h2>
      <blockquote class="italic text-gray-800 font-bold">
        “تلقيت المساعدة الطبية في الوقت المناسب حين فقدت الأمل. شكراً للصليب الأحمر.”
      </blockquote>
    </section>
  </main>
</template>

<script setup>
</script>
