<template>
  <main>
    <section class="horizontal-projects">
      <div class="horizontal-card">
        <img src="@/assets/images/clinic.jpg" alt="عيادة متنقلة" />
        <div class="card-text">
          <h3>العيادة المتنقلة للعيون</h3>
          <p class="summary-text">تقديم خدمات صحية متنقلة...</p>
          <span class="more-text" style="display: none;">
            👁️ العيادة المتنقلة للعيون ...
          </span>
          <a href="#" class="read-more-btn">تفاصيل المشروع</a>
        </div>
      </div>
    </section>

    <section class="vertical-projects">
      <div class="vertical-card">
        <img src="@/assets/images/clinicteeth.jpg" alt="عيادة متنقلة" />
        <div class="vertical-card-text">
          <h3>العيادة المتنقلة للأسنان</h3>
          <p class="summary-text">تقديم خدمات صحية متنقلة...</p>
          <span class="more-text" style="display: none;">
            🦷 العيادة المتنقلة للأسنان ...
          </span>
          <a href="#" class="read-more-btn">تفاصيل المشروع</a>
        </div>
      </div>
    </section>
  </main>
</template>

<script>
export default {
  name: "HealthcarePage",
};
</script>

 