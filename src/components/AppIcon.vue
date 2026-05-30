<template>
  <div
    class="app-icon"
    :class="[`variant-${variant}`, { active }]"
    :style="containerStyle"
  >
    <component :is="iconComponent" :size="iconSize" :stroke-width="1.5" />
    <span v-if="label" class="icon-label">{{ label }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import {
  Home,
  Package,
  ShoppingCart,
  ShoppingBag,
  User,
  Phone,
  Headphones,
  MessageCircle,
  ScrollText,
  BookOpen,
  Star,
  Flame,
  Gift,
  ChefHat,
  Utensils,
  Clock,
  Coffee,
  Soup,
  PackageCheck,
  Truck,
  Archive,
  CheckCircle,
  CircleDot
} from 'lucide-vue-next'

const props = defineProps({
  name: {
    type: String,
    required: true
  },
  active: {
    type: Boolean,
    default: false
  },
  size: {
    type: Number,
    default: 22
  },
  variant: {
    type: String,
    default: 'plain',
    validator: (value) => ['plain', 'circle', 'soft', 'nav', 'feature'].includes(value)
  },
  label: {
    type: String,
    default: ''
  }
})

const iconMap = {
  home: Home,
  products: ShoppingBag,
  cart: ShoppingCart,
  profile: User,
  contact: MessageCircle,
  brand: ScrollText,
  featured: Star,
  hot: Flame,
  gift: Gift,
  noodle: Utensils,
  breakfast: Coffee,
  soup: Soup,
  mix: Utensils,
  family: PackageCheck,
  delivery: Truck,
  storage: Archive,
  recipe: ChefHat,
  quality: CheckCircle,
  package: Package,
  clock: Clock,
  bowl: CircleDot,
  cooking: ChefHat
}

const iconComponent = computed(() => {
  return iconMap[props.name] || Package
})

const iconSize = computed(() => {
  if (props.variant === 'nav') return 22
  if (props.variant === 'feature') return 26
  if (props.variant === 'soft') return 20
  return props.size
})

const containerStyle = computed(() => {
  return {}
})
</script>

<style scoped>
.app-icon {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--color-icon-default);
  transition: all 0.2s ease;
}

.app-icon.variant-plain {
  padding: 0;
}

.app-icon.variant-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-icon-bg);
  border: 1px solid var(--color-icon-border);
}

.app-icon.variant-soft {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-icon-bg);
  border: 1px solid var(--color-icon-border);
}

.app-icon.variant-nav {
  flex-direction: column;
  gap: 4px;
  padding: 4px;
  border-radius: 0;
  width: 100%;
}

.app-icon.variant-feature {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-icon-bg);
  border: 1px solid var(--color-icon-border);
}

.app-icon.active {
  color: var(--color-icon-active);
}

.app-icon.active.variant-circle,
.app-icon.active.variant-soft,
.app-icon.active.variant-feature {
  background: var(--color-icon-active-bg);
  border-color: var(--color-icon-active);
}

.app-icon.active.variant-nav {
  background: transparent;
  border: none;
}

.icon-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--color-icon-default);
}

.app-icon.active .icon-label {
  color: var(--text-primary);
}

.app-icon.variant-nav .icon-label {
  font-size: 11px;
}

.app-icon.variant-nav.active .icon-label {
  color: var(--color-icon-active);
}
</style>
