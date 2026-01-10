<template>
  <article class="prose dark:prose-invert max-w-none">
    <ContentRenderer v-if="page" :value="page" />
    <p v-else>Loading...</p>
  </article>
</template>

<script setup>
const route = useRoute();
const { data: page } = await useAsyncData(route.path, () => {
  return queryCollection("content").path(route.path).first();
});

useHead({
  title: () => page.value?.title,
});
</script>
