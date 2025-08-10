<template>
  <section class="emergency-section">
    <div class="emergency-heading">
      <h1>يحدث الآن</h1>
      <p>تابع آخر الأحداث الإنسانية الطارئة والتدخلات العاجلة</p>
    </div>

    <div class="emergency-list">
      <article class="emergency-card" v-for="(item, index) in emergencies" :key="index">
        <img :src="item.image" :alt="item.title" />
        <h2>{{ item.title }}</h2>
        <p>{{ item.summary }}</p>
        <a href="#" class="read-more-btn">اقرأ المزيد</a>
      </article>
    </div>
  </section>
</template>

<script>
export default {
  name: "EmergencyAppeals",
  data() {
    return {
      emergencies: [
        {
          title: "زلزال مدمر في تركيا",
          summary: "فرق الإغاثة تعمل على تقديم المساعدات العاجلة للمتضررين.",
          image: require('@/assets/images/trky.webp'),
        },
        {
          title: "فيضانات في السودان",
          summary: "فرق الصليب الأحمر تقدم مساعدات طارئة للمتضررين.",
          image: require('@/assets/images/swdan.jpeg'),
        },
        {
          title: "نزوح في أفغانستان",
          summary: "أكثر من مليون شخص بحاجة لدعم عاجل لمواجهة الأزمة.",
          image: require('@/assets/images/News.gif'),
        },
      ],
    };
  },
};
</script>

<style scoped>
.emergency-section {
  padding: 20px;
}
.emergency-heading h1 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}
.emergency-list {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}
.emergency-card {
  border: 1px solid #ccc;
  border-radius: 8px;
  width: 300px;
  padding: 15px;
  background: #fff;
}
.emergency-card img {
  width: 100%;
  border-radius: 8px;
}
.read-more-btn {
  display: inline-block;
  margin-top: 10px;
  color: #007bff;
  cursor: pointer;
  text-decoration: underline;
}
</style>
