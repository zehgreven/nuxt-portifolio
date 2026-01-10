<template>
  <BlogPosts v-slot="{ posts }" :limit="limit">
    <div v-for="post in posts" :key="post.path">
      <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
    </div>
  </BlogPosts>
</template>

<script setup>
const props = defineProps({
  limit: {
    type: String,
    default: null,
  },
});
</script>
