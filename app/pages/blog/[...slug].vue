<template>
  <article
    class="prose dark:prose-invert prose-pre:bg-white dark:prose-pre:bg-gray-800 prose-pre:text-gray-700 dark:prose-pre:text-gray-300"
  >
    <ContentRenderer v-if="page" :value="page" />
    <p v-else>Loading...</p>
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
</script>
