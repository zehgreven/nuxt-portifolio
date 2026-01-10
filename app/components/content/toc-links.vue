<template>
  <ul>
    <li v-for="link in links" :key="link.id">
      <NuxtLink
        :to="{ path: route.path, hash: `#${link.id}` }"
        :class="{
          'pl-4': level,
          'font-semibold text-green-600 dark:text-green-400':
            link.id === activeId,
        }"
      >
        {{ link.text }}
      </NuxtLink>
      <TocLinks
        v-if="link.children && link.children.length"
        :links="link.children"
        :level="level + 1"
        :active-id="activeId"
      />
    </li>
  </ul>
</template>

<script setup>
const route = useRoute();
defineProps({
  links: Array,
  level: {
    type: Number,
    default: 0,
  },
  activeId: {
    type: String,
    default: null,
  },
});
</script>
