<template>
  <div class="space-y-4 max-w-2xl mx-auto">
    <div class="text-sm font-bold text-slate-500 mb-2 text-center">
      Nhấn chọn 1 trong 4 đáp án đúng bên dưới:
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      <button
        v-for="(option, idx) in normalizedOptions"
        :key="idx"
        type="button"
        @click="selectOption(option.value)"
        :class="[
          'p-4 rounded-3xl border-3 flex items-center gap-3.5 text-left transition-all duration-200 cursor-pointer shadow-sm group active:scale-98',
          isSelected(option.value)
            ? 'bg-amber-100 border-amber-500 text-amber-950 scale-102 shadow-md ring-4 ring-amber-300'
            : 'bg-white border-slate-200 hover:border-amber-300 hover:bg-amber-50/60 hover:shadow-md'
        ]"
      >
        <!-- Letter Tag (A, B, C, D) -->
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

        <!-- Option Visual / Text -->
        <div class="flex-1 flex flex-col items-start">
          <div v-if="option.svgHtml" class="w-full flex justify-center mb-1" v-html="option.svgHtml"></div>
          <div v-if="option.lines && option.lines.length" class="space-y-0.5 text-xs sm:text-sm font-bold text-slate-800">
            <div v-for="(line, lIdx) in option.lines" :key="lIdx">{{ line }}</div>
          </div>
          <span v-else class="font-black text-base sm:text-lg text-slate-800 leading-snug" :class="option.svgHtml ? 'w-full text-center text-sm sm:text-base' : ''">
            {{ option.label }}
          </span>
        </div>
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
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])

const normalizedOptions = computed(() => {
  return (props.question.options || []).map((opt, idx) => {
    if (typeof opt === 'object' && opt !== null) {
      return {
        value: String(opt.value ?? getLetter(idx)),
        label: opt.label || opt.text || String(opt.value),
        lines: opt.lines || null,
        svgHtml: opt.svgHtml || null
      }
    }
    return { value: String(opt), label: String(opt), lines: null, svgHtml: null }
  })
})

function getLetter(idx) {
  return ['A', 'B', 'C', 'D'][idx] || ''
}

function isSelected(val) {
  return props.modelValue === val
}

function selectOption(val) {
  soundManager.playClick()
  emit('update:modelValue', val)
}
</script>
