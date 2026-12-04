<script setup>
defineProps({ name: { type: String, default: 'spark' } });
const paths = {
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  external: 'M7 17 17 7M7 7h10v10',
  spark: 'm12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4Z',
  tee: 'm8 4-5 3 2 5 3-1v9h8v-9l3 1 2-5-5-3c-1 3-7 3-8 0Z',
  hoodie: 'M8 8C6 2 18 2 16 8l5 3-2 6-3-1v5H8v-5l-3 1-2-6 5-3Zm0 0 4 3 4-3M10 17h4',
  shirt: 'm8 4 4 3 4-3 5 4-3 5-2-1v8H8v-8l-2 1-3-5 5-4Zm4 3v13',
  pants: 'M7 3h10l2 18h-5l-2-12-2 12H5L7 3Zm0 4h10',
  shoe: 'M3 14V8l5 2 3-2 3 6 7 2v4H3v-6Zm0 2h11m-3-4 3-1',
  bag: 'M5 8h14l1 13H4L5 8Zm3 0V6a4 4 0 0 1 8 0v2',
  hanger: 'M10 6a2 2 0 1 1 2 2v3L3 17v2h18v-2l-9-6',
  ruler: 'm3 16 13-13 5 5L8 21l-5-5Zm7-7 2 2m1-5 2 2m-8 4 2 2m-5 1 2 2',
  parcel: 'm3 7 9-4 9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4m-9 4v10M7 5l9 4v5',
  check: 'm5 12 4 4L19 6',
  chat: 'M4 4h16v12H9l-5 4V4Zm4 5h8m-8 4h5',
};
</script>

<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path :d="paths[name] || paths.spark" /></svg>
</template>
