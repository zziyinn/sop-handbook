<script setup>
import { computed, inject } from "vue";
import { useLangs } from "vitepress/dist/client/theme-default/composables/langs";
import VPLink from "vitepress/dist/client/theme-default/components/VPLink.vue";

const { localeLinks } = useLangs({ correspondingLink: true });
const target = computed(() => localeLinks.value[0]);
const closeScreen = inject("close-screen", () => {});
</script>

<template>
  <VPLink
    v-if="target"
    class="VPNavScreenMenuLink lang-toggle-screen"
    :href="target.link"
    :no-icon="true"
    :aria-label="`Switch to ${target.text}`"
    @click="closeScreen"
  >
    <span class="vpi-languages icon" aria-hidden="true" />
    <span>{{ target.text }}</span>
  </VPLink>
</template>

<style scoped>
.lang-toggle-screen {
  display: flex;
  align-items: center;
  gap: 8px;
}

.lang-toggle-screen .icon {
  font-size: 16px;
}
</style>
