<script setup>
import { computed } from "vue";
import { useLangs } from "vitepress/dist/client/theme-default/composables/langs";
import VPLink from "vitepress/dist/client/theme-default/components/VPLink.vue";

const { localeLinks } = useLangs({ correspondingLink: true });
const target = computed(() => localeLinks.value[0]);
</script>

<template>
  <VPLink
    v-if="target"
    class="lang-toggle"
    :href="target.link"
    :no-icon="true"
    :aria-label="`Switch to ${target.text}`"
  >
    <span class="vpi-languages icon" aria-hidden="true" />
    <span class="label">{{ target.text }}</span>
  </VPLink>
</template>

<style scoped>
.lang-toggle {
  display: none;
  align-items: center;
  gap: 6px;
  padding: 0 12px;
  line-height: var(--vp-nav-height);
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  transition: color 0.25s;
}

.lang-toggle:hover {
  color: var(--vp-c-brand-1);
}

.lang-toggle .icon {
  font-size: 16px;
}

@media (min-width: 1280px) {
  .lang-toggle {
    display: flex;
  }

  .lang-toggle::before {
    margin-right: 16px;
    margin-left: 8px;
    width: 1px;
    height: 24px;
    background-color: var(--vp-c-divider);
    content: "";
  }
}
</style>
