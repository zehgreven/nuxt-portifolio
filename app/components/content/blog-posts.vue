<template>
  <div>
    <slot :posts="posts">
      <section class="not-prose font-mono">
        <h2 class="text-2xl font-semibold mb-10">Blog Posts</h2>
        <p class="mb-10">This is the list of my recent blog posts</p>
        <div class="column text-gray-500 dark:text-gray-400 text-sm">
          <div>Date</div>
          <div>Title</div>
        </div>
        <ul>
          <li v-for="post in posts" :key="post.path">
            <NuxtLink
              :to="post.path"
              class="column hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <div
                :class="{
                  'pl-10': !post.displayYear,
                  'text-gray-500 dark:text-gray-400': post.displayYear,
                }"
              >
                {{ post.displayYear }}
              </div>
              <div>{{ post.title }}</div>
            </NuxtLink>
          </li>
        </ul>
      </section>
    </slot>
  </div>
</template>

<script setup>
const props = defineProps({
  limit: {
    type: String,
    default: null,
  },
});

const { data } = await useAsyncData("blog-list", async () => {
  const query = queryCollection("blog").select("title", "path", "publishedAt");

  if (props.limit) {
    query.limit(props.limit);
  }

  const result = await query.all();

  return result.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
});

const posts = computed(() => {
  const result = data.value || [];
  let lastYear = null;
  return result.map((post) => {
    const year = new Date(post.publishedAt).getFullYear();
    const displayYear = year !== lastYear ? year : null;
    post.displayYear = displayYear;
    lastYear = year;
    return post;
  });
});
</script>

<style scoped>
.column {
  @apply flex items-center gap-8 py-2 border-b border-gray-200 dark:border-gray-700;
}
</style>
