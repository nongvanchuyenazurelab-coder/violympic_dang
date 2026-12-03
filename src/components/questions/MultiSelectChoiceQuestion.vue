<template>
  <div class="space-y-4 max-w-xl mx-auto">
    <div class="text-sm font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-xl px-4 py-2 text-center">
      Chọn TẤT CẢ các đáp án đúng bên dưới (có thể chọn nhiều ô):
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      <button
        v-for="(option, idx) in normalizedOptions"
        :key="idx"
        type="button"
        @click="toggleOption(option.value)"
        :class="[
          'p-4 rounded-3xl border-3 flex items-center justify-between gap-3 text-left transition-all duration-200 cursor-pointer shadow-sm group active:scale-98',
          isSelected(option.value)
            ? 'bg-amber-100 border-amber-500 text-amber-950 scale-102 shadow-md ring-4 ring-amber-300'
            : 'bg-white border-slate-200 hover:border-amber-300 hover:bg-amber-50/60 hover:shadow-md'
        ]"
      >
        <div class="flex items-center gap-3">
          <span
            :class="[
              'w-10 h-10 rounded-2xl flex items-center justify-center font-black text-base transition-all flex-shrink-0',
              isSelected(option.value)
                ? 'bg-amber-500 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 group-hover:bg-amber-200 group-hover:text-amber-900'
            ]"
          >
            {{ getLetter(idx) }}
          </span>
          <span class="font-black text-base sm:text-lg text-slate-800 leading-snug">
            {{ option.label }}
          </span>
        </div>

        <span class="text-2xl flex-shrink-0" :class="isSelected(option.value) ? 'text-amber-600' : 'text-slate-300'">
          {{ isSelected(option.value) ? '☑' : '☐' }}
        </span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { soundManager } from '../../utils/soundEffects'

const props = defineProps({
  question: {
    type: Object,
    required: true
  },
  modelValue: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:modelValue'])

const normalizedOptions = computed(() => {
  return (props.question.options || []).map(opt => {
    if (typeof opt === 'object' && opt !== null) {
      return { value: String(opt.value), label: opt.label || String(opt.value) }
    }
    return { value: String(opt), label: String(opt) }
  })
})

function getLetter(idx) {
  return ['A', 'B', 'C', 'D'][idx] || ''
}

function isSelected(val) {
  return Array.isArray(props.modelValue) && props.modelValue.includes(val)
}

function toggleOption(val) {
  soundManager.playClick()
  const current = Array.isArray(props.modelValue) ? [...props.modelValue] : []
  const idx = current.indexOf(val)
  if (idx >= 0) {
    current.splice(idx, 1)
  } else {
    current.push(val)
  }
  emit('update:modelValue', current)
}
</script>
