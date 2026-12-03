<template>
  <div class="space-y-5 max-w-3xl mx-auto select-none">
    <div class="text-xs sm:text-sm font-bold text-slate-500 text-center">
      Kéo thả thẻ bên dưới hoặc chạm vào thẻ rồi chạm vào ô <span class="text-amber-600 font-black">[ ? ]</span> để điền (bấm vào ô đã điền để gỡ ra):
    </div>

    <!-- VARIANT 1: Base-10 Blocks (Cấu tạo số với khối lập phương) -->
    <div v-if="question.variant === 'base10_blocks'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      <div
        v-for="(slot, idx) in question.slots"
        :key="slot.id"
        class="p-3 bg-white border-2 border-slate-200 rounded-3xl flex flex-col items-center justify-between gap-3 shadow-xs"
      >
        <div class="text-xs font-black text-slate-500 uppercase tracking-wide">
          Nhóm {{ idx + 1 }}
        </div>
        <div class="w-full flex items-center justify-center" v-html="getBlockSvg(slot)"></div>
        <button
          type="button"
          @click="handleSlotClick(slot.id)"
          @dragover.prevent="dragOverSlot = slot.id"
          @dragleave="dragOverSlot = null"
          @drop.prevent="handleDrop(slot.id)"
          :class="[
            'w-full py-2.5 px-3 rounded-2xl border-2 font-black text-lg transition-all cursor-pointer min-h-[48px] flex items-center justify-center',
            modelValue[slot.id]
              ? 'bg-emerald-100 border-emerald-500 text-emerald-900 shadow-xs'
              : dragOverSlot === slot.id
                ? 'bg-amber-100 border-amber-500 text-amber-800 scale-105'
                : 'bg-slate-50 border-dashed border-slate-400 text-slate-400 hover:border-amber-400 hover:bg-amber-50/40'
          ]"
        >
          {{ modelValue[slot.id] || '[ ? ]' }}
        </button>
      </div>
    </div>

    <!-- VARIANT 2: Ordering Slots (So sánh & Sắp xếp thứ tự) -->
    <div v-else class="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-3 px-4 bg-sky-50/60 border-2 border-sky-200 rounded-3xl">
      <template v-for="(slot, idx) in question.slots" :key="slot.id">
        <span v-if="idx > 0 && question.separator" class="text-2xl font-black text-amber-600">
          {{ question.separator }}
        </span>
        <button
          type="button"
          @click="handleSlotClick(slot.id)"
          @dragover.prevent="dragOverSlot = slot.id"
          @dragleave="dragOverSlot = null"
          @drop.prevent="handleDrop(slot.id)"
          :class="[
            'min-w-[100px] sm:min-w-[120px] py-3 px-4 rounded-2xl border-2 font-black text-base transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5',
            modelValue[slot.id]
              ? 'bg-emerald-100 border-emerald-500 text-emerald-900 shadow-xs'
              : dragOverSlot === slot.id
                ? 'bg-amber-100 border-amber-500 text-amber-800 scale-105'
                : 'bg-white border-dashed border-slate-400 text-slate-400 hover:border-amber-400 hover:bg-amber-50/40'
          ]"
        >
          <span class="text-[10px] font-bold text-slate-400 uppercase">{{ slot.label || `Vị trí ${idx + 1}` }}</span>
          <span class="text-base sm:text-lg">{{ modelValue[slot.id] || '[ ? ]' }}</span>
        </button>
      </template>
    </div>

    <!-- Chips Bank -->
    <div class="p-4 bg-amber-50/70 border-2 border-amber-200 rounded-3xl">
      <div class="text-xs font-black text-amber-800 uppercase tracking-wider text-center mb-3">
        Kho thẻ chọn ({{ remainingChips.length }} thẻ còn lại)
      </div>
      <div class="flex flex-wrap items-center justify-center gap-3 min-h-[52px]">
        <button
          v-for="chip in remainingChips"
          :key="chip"
          type="button"
          draggable="true"
          @dragstart="draggedChip = chip"
          @dragend="draggedChip = null"
          @click="selectChip(chip)"
          :class="[
            'px-5 py-2.5 rounded-2xl border-2 font-black text-base sm:text-lg transition-all cursor-grab active:cursor-grabbing shadow-xs',
            selectedChip === chip
              ? 'bg-amber-500 border-amber-600 text-white scale-105 ring-4 ring-amber-300'
              : 'bg-white border-amber-300 text-amber-950 hover:bg-amber-100 hover:border-amber-400'
          ]"
        >
          {{ chip }}
        </button>
        <span v-if="remainingChips.length === 0" class="text-xs font-bold text-emerald-700">
          ✓ Đã xếp hết các thẻ! Bé hãy kiểm tra lại rồi qua câu tiếp theo nhé.
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { soundManager } from '../../utils/soundEffects'
import { renderTensAndUnitsSVG } from '../../utils/isometricSvg'

const props = defineProps({
  question: {
    type: Object,
    required: true
  },
  modelValue: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['update:modelValue'])

const selectedChip = ref(null)
const draggedChip = ref(null)
const dragOverSlot = ref(null)

const usedValues = computed(() => {
  return new Set(Object.values(props.modelValue || {}).filter(v => v !== undefined && v !== null && v !== '').map(String))
})

const remainingChips = computed(() => {
  return (props.question.chips || []).filter(chip => !usedValues.value.has(String(chip)))
})

function getBlockSvg(slot) {
  return renderTensAndUnitsSVG(slot.tens, slot.units, slot.color)
}

function selectChip(chip) {
  soundManager.playClick()
  selectedChip.value = selectedChip.value === String(chip) ? null : String(chip)
}

function assignChipToSlot(slotId, chipValue) {
  const next = { ...(props.modelValue || {}) }
  // Remove chipValue if somehow assigned elsewhere
  Object.keys(next).forEach(k => {
    if (String(next[k]) === String(chipValue)) delete next[k]
  })
  next[slotId] = String(chipValue)
  emit('update:modelValue', next)
  selectedChip.value = null
  draggedChip.value = null
  dragOverSlot.value = null
  soundManager.playClick()
}

function handleSlotClick(slotId) {
  const current = props.modelValue?.[slotId]
  if (selectedChip.value) {
    assignChipToSlot(slotId, selectedChip.value)
    return
  }
  if (current) {
    const next = { ...(props.modelValue || {}) }
    delete next[slotId]
    emit('update:modelValue', next)
    soundManager.playClick()
  } else if (remainingChips.value.length === 1) {
    // Convenience: if only 1 chip left, tapping empty slot places it
    assignChipToSlot(slotId, remainingChips.value[0])
  }
}

function handleDrop(slotId) {
  if (draggedChip.value !== null) {
    assignChipToSlot(slotId, draggedChip.value)
  }
  dragOverSlot.value = null
}
</script>
