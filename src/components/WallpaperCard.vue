<script setup lang="ts">
import type { Wallpaper } from "../data/wallpapers";

defineProps<{
  wallpaper: Wallpaper;
  favorite: boolean;
}>();

const emit = defineEmits<{
  open: [];
  toggleFavorite: [];
}>();
</script>

<template>
  <article
    class="group relative cursor-pointer overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-neutral-900/15 hover:ring-neutral-300"
    @click="emit('open')"
  >
    <div class="aspect-16/10 overflow-hidden">
      <img
        :src="wallpaper.src"
        :alt="wallpaper.title"
        loading="lazy"
        class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
    </div>

    <!-- 底部渐变信息层 -->
    <div
      class="pointer-events-none absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent opacity-80 transition group-hover:opacity-100"
    />

    <div
      class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4"
    >
      <div class="min-w-0">
        <span
          class="inline-block rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-medium text-white/90 backdrop-blur"
        >
          {{ wallpaper.category }}
        </span>
        <h3 class="mt-1.5 truncate text-base font-semibold text-white">
          {{ wallpaper.title }}
        </h3>
      </div>

      <div
        class="flex shrink-0 gap-2 opacity-0 transition duration-300 group-hover:opacity-100"
      >
        <button
          type="button"
          :aria-label="favorite ? '取消收藏' : '收藏'"
          class="flex size-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition hover:bg-black/70"
          @click.stop="emit('toggleFavorite')"
        >
          <svg
            viewBox="0 0 24 24"
            class="size-4.5"
            :class="
              favorite
                ? 'fill-rose-500 stroke-rose-500'
                : 'fill-none stroke-white'
            "
            stroke-width="2"
          >
            <path
              d="M12 21s-7.5-4.6-9.6-9.1C.8 8.4 2.9 5 6.3 5c2 0 3.6 1 4.7 2.6A5.9 5.9 0 0 1 15.7 5c3.4 0 5.5 3.4 3.9 6.9C19.5 16.4 12 21 12 21Z"
            />
          </svg>
        </button>
        <a
          :href="wallpaper.src"
          :download="`${wallpaper.title}.jpg`"
          aria-label="下载壁纸"
          class="flex size-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition hover:bg-black/70"
          @click.stop
        >
          <svg
            viewBox="0 0 24 24"
            class="size-4.5 fill-none stroke-current"
            stroke-width="2"
          >
            <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16" />
          </svg>
        </a>
      </div>
    </div>
  </article>
</template>
