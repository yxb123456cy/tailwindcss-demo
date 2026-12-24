<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import type { Wallpaper } from '../data/wallpapers'

const props = defineProps<{
  wallpaper: Wallpaper
  favorite: boolean
}>()

const emit = defineEmits<{
  close: []
  prev: []
  next: []
  toggleFavorite: []
}>()

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') emit('close')
  else if (e.key === 'ArrowLeft') emit('prev')
  else if (e.key === 'ArrowRight') emit('next')
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  document.body.style.overflow = 'hidden'
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
    role="dialog"
    aria-modal="true"
    :aria-label="props.wallpaper.title"
    @click.self="emit('close')"
  >
    <button
      type="button"
      aria-label="关闭"
      class="absolute top-5 right-5 flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
      @click="emit('close')"
    >
      <svg viewBox="0 0 24 24" class="size-5 fill-none stroke-current" stroke-width="2">
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
    </button>

    <button
      type="button"
      aria-label="上一张"
      class="absolute left-5 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
      @click="emit('prev')"
    >
      <svg viewBox="0 0 24 24" class="size-5 fill-none stroke-current" stroke-width="2">
        <path d="m15 5-7 7 7 7" />
      </svg>
    </button>

    <button
      type="button"
      aria-label="下一张"
      class="absolute right-5 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
      @click="emit('next')"
    >
      <svg viewBox="0 0 24 24" class="size-5 fill-none stroke-current" stroke-width="2">
        <path d="m9 5 7 7-7 7" />
      </svg>
    </button>

    <div class="flex w-full max-w-5xl flex-col items-center gap-4" @click.stop>
      <img
        :src="props.wallpaper.src"
        :alt="props.wallpaper.title"
        class="max-h-[72vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
      />

      <div class="flex w-full flex-wrap items-center justify-between gap-4">
        <div>
          <h2 class="text-xl font-semibold text-white">{{ props.wallpaper.title }}</h2>
          <p class="mt-1 text-sm text-neutral-400">
            {{ props.wallpaper.subtitle }} ·
            <span v-for="tag in props.wallpaper.tags" :key="tag" class="mr-1">#{{ tag }}</span>
          </p>
        </div>

        <div class="flex items-center gap-3">
          <button
            type="button"
            class="rounded-full border border-white/20 px-4 py-2 text-sm text-white transition hover:bg-white/10"
            @click="emit('toggleFavorite')"
          >
            {{ props.favorite ? '♥ 已收藏' : '♡ 收藏' }}
          </button>
          <a
            :href="props.wallpaper.src"
            :download="`${props.wallpaper.title}.jpg`"
            class="rounded-full bg-white px-5 py-2 text-sm font-medium text-neutral-900 transition hover:bg-neutral-200"
          >
            下载原图
          </a>
        </div>
      </div>
    </div>
  </div>
</template>