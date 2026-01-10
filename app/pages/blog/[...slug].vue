<template>
  <article
    class="prose dark:prose-invert max-w-none prose-pre:bg-white dark:prose-pre:bg-gray-800 prose-pre:text-gray-700 dark:prose-pre:text-gray-300"
  >
    <div class="grid grid-cols-6 gap-16">
      <div
        :class="{
          'col-span-6': !page?.body.toc.links.length,
          'col-span-6 md:col-span-4': page?.body.toc.links.length,
        }"
      >
        <ContentRenderer v-if="page" :value="page" />
        <template v-else>
          <div class="empty-page">
            <h1>Page Not Found</h1>
            <p>Oops! The content you're looking for doesn't exist.</p>
            <NuxtLink to="/blog">Go back to blogs</NuxtLink>
          </div>
        </template>
      </div>
      <aside
        v-if="page?.body.toc.links.length"
        class="col-span-2 hidden md:block sticky top-24 self-start not-prose"
      >
        <nav>
          <p class="text-sm font-semibold mb-4">On this page</p>
          <TocLinks :links="page.body.toc.links" :active-id="activeId" />
        </nav>
      </aside>
    </div>
  </article>
</template>

<script setup>
const route = useRoute();
const { data: page } = await useAsyncData(route.path, () => {
  return queryCollection("blog").path(route.path).first();
});

useHead({
  title: () => page.value?.title,
  meta: [
    {
      name: "description",
      content: () => page.value?.description || "",
    },
  ],
});

const activeId = ref(null);

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeId.value = entry.target.id;
        }
      });
    },
    {
      root: null,
      threshold: 0.5,
    }
  );

  setTimeout(() => {
    const elements = document.querySelectorAll("h2, h3");
    elements.forEach((el) => observer.observe(el));
  }, 200);

  onBeforeUnmount(() => {
    observer.disconnect();
  });
});
</script>
