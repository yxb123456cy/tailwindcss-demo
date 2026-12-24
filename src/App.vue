<script setup lang="ts">
import { computed, ref, watch } from "vue";
import WallpaperCard from "./components/WallpaperCard.vue";
import WallpaperLightbox from "./components/WallpaperLightbox.vue";
import { categories, wallpapers } from "./data/wallpapers";

const FAVORITES_KEY = "wallpaper-demo:favorites";

function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

const activeCategory = ref<string>("全部");
const onlyFavorites = ref(false);
const query = ref("");
const favorites = ref<string[]>(loadFavorites());
const previewId = ref<string | null>(null);

watch(
  favorites,
  (value) => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(value));
  },
  { deep: true },
);

const filtered = computed(() => {
  const keyword = query.value.trim().toLowerCase();
  return wallpapers.filter((w) => {
    if (activeCategory.value !== "全部" && w.category !== activeCategory.value)
      return false;
    if (onlyFavorites.value && !favorites.value.includes(w.id)) return false;
    if (keyword) {
      const haystack =
        `${w.title} ${w.subtitle} ${w.category} ${w.tags.join(" ")}`.toLowerCase();
      if (!haystack.includes(keyword)) return false;
    }
    return true;
  });
});

const previewIndex = computed(() => {
  if (!previewId.value) return -1;
  return filtered.value.findIndex((w) => w.id === previewId.value);
});

const previewWallpaper = computed(() =>
  previewIndex.value >= 0 ? filtered.value[previewIndex.value] : undefined,
);

function countOf(category: string) {
  return category === "全部"
    ? wallpapers.length
    : wallpapers.filter((w) => w.category === category).length;
}

function selectCategory(category: string) {
  activeCategory.value = category;
  onlyFavorites.value = false;
}

function toggleFavorite(id: string) {
  const idx = favorites.value.indexOf(id);
  if (idx >= 0) favorites.value.splice(idx, 1);
  else favorites.value.push(id);
}

function openPreview(id: string) {
  previewId.value = id;
}

function closePreview() {
  previewId.value = null;
}

function stepPreview(delta: number) {
  const list = filtered.value;
  if (!list.length || previewIndex.value < 0) return;
  const next = (previewIndex.value + delta + list.length) % list.length;
  previewId.value = list[next].id;
}
</script>

<template>
  <div class="min-h-screen bg-neutral-50 text-neutral-900">
    <div class="mx-auto flex max-w-[1600px]">
      <!-- 左侧栏 -->
      <aside
        class="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-neutral-200 bg-white/90 px-4 py-6 lg:flex"
      >
        <a href="#" class="flex items-center gap-2.5 px-2">
          <span
            class="flex size-9 items-center justify-center rounded-xl bg-linear-to-br from-violet-500 to-sky-500 text-lg font-bold text-white"
          >
            壁
          </span>
          <span class="text-lg font-semibold tracking-wide">壁纸馆</span>
          <span
            class="rounded-md bg-neutral-100 px-1.5 py-0.5 text-[10px] text-neutral-500"
            >PC</span
          >
        </a>

        <nav class="mt-8 flex-1 space-y-1">
          <p
            class="px-2 pb-2 text-xs font-medium tracking-wider text-neutral-400 uppercase"
          >
            分类
          </p>
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            class="flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition"
            :class="
              activeCategory === category && !onlyFavorites
                ? 'bg-violet-50 font-medium text-violet-700 ring-1 ring-violet-200'
                : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
            "
            @click="selectCategory(category)"
          >
            <span>{{ category }}</span>
            <span class="text-xs text-neutral-500">{{
              countOf(category)
            }}</span>
          </button>
        </nav>

        <div class="border-t border-neutral-200 pt-4">
          <button
            type="button"
            class="flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition"
            :class="
              onlyFavorites
                ? 'bg-rose-50 text-rose-600 ring-1 ring-rose-200'
                : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
            "
            @click="onlyFavorites = !onlyFavorites"
          >
            <span>♥ 我的收藏</span>
            <span class="text-xs text-neutral-500">{{ favorites.length }}</span>
          </button>
          <p class="mt-4 px-3 text-xs leading-relaxed text-neutral-400">
            本地壁纸 Demo · 数据保存在浏览器
          </p>
        </div>
      </aside>

      <!-- 主内容 -->
      <main class="min-w-0 flex-1">
        <header
          class="sticky top-0 z-20 flex items-center gap-4 border-b border-neutral-200 bg-white/80 px-6 py-4 backdrop-blur-xl"
        >
          <div class="relative flex-1">
            <svg
              viewBox="0 0 24 24"
              class="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 fill-none stroke-neutral-400"
              stroke-width="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              v-model="query"
              type="search"
              placeholder="搜索壁纸标题、标签，如：海边、二次元…"
              class="w-full rounded-full border border-neutral-200 bg-white py-2.5 pr-4 pl-11 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-violet-400/50 focus:ring-2 focus:ring-violet-500/20 focus:outline-none"
            />
          </div>

          <div
            class="hidden items-center gap-2 text-sm text-neutral-500 sm:flex"
          >
            <span
              class="rounded-full bg-emerald-50 px-2.5 py-1 text-xs text-emerald-700"
            >
              共 {{ wallpapers.length }} 张
            </span>
          </div>
        </header>

        <section class="px-6 py-8">
          <div class="mb-7 flex items-end justify-between gap-4">
            <div>
              <h1 class="text-2xl font-bold tracking-tight sm:text-3xl">
                {{
                  onlyFavorites
                    ? "我的收藏"
                    : activeCategory === "全部"
                      ? "发现好壁纸"
                      : activeCategory
                }}
              </h1>
              <p class="mt-1.5 text-sm text-neutral-500">
                精选 {{ filtered.length }} 张高清壁纸，点击卡片查看大图
              </p>
            </div>
            <div class="flex gap-1.5 lg:hidden">
              <button
                v-for="category in categories"
                :key="category"
                type="button"
                class="rounded-full px-3 py-1.5 text-xs transition"
                :class="
                  activeCategory === category && !onlyFavorites
                    ? 'bg-violet-600 text-white'
                    : 'bg-neutral-200/70 text-neutral-600 hover:bg-neutral-200'
                "
                @click="selectCategory(category)"
              >
                {{ category }}
              </button>
            </div>
          </div>

          <div
            v-if="filtered.length"
            class="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4"
          >
            <WallpaperCard
              v-for="item in filtered"
              :key="item.id"
              :wallpaper="item"
              :favorite="favorites.includes(item.id)"
              @open="openPreview(item.id)"
              @toggle-favorite="toggleFavorite(item.id)"
            />
          </div>

          <div
            v-else
            class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 py-24 text-center"
          >
            <p class="text-4xl">🖼️</p>
            <p class="mt-4 text-neutral-700">没有找到匹配的壁纸</p>
            <p class="mt-1 text-sm text-neutral-400">
              试试换个关键词，或清空筛选条件
            </p>
            <button
              type="button"
              class="mt-5 rounded-full bg-neutral-900 px-4 py-2 text-sm text-white transition hover:bg-neutral-700"
              @click="
                () => {
                  query = '';
                  activeCategory = '全部';
                  onlyFavorites = false;
                }
              "
            >
              重置筛选
            </button>
          </div>
        </section>
      </main>
    </div>

    <WallpaperLightbox
      v-if="previewWallpaper"
      :wallpaper="previewWallpaper"
      :favorite="favorites.includes(previewWallpaper.id)"
      @close="closePreview"
      @prev="stepPreview(-1)"
      @next="stepPreview(1)"
      @toggle-favorite="toggleFavorite(previewWallpaper.id)"
    />
  </div>
</template>
