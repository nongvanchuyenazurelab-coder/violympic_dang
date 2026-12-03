<template>
  <div class="my-3 flex flex-col items-center justify-center p-3 sm:p-4 bg-slate-50/60 rounded-2xl border border-slate-200 select-none print:border-none print:shadow-none print:bg-white print:my-1 print:p-0">
    
    <!-- ================================================================= -->
    <!-- 1. THÁP KHỐI LẬP PHƯƠNG 3D (10 KHỐI XẾP THÀNH 4 TẦNG)            -->
    <!-- ================================================================= -->
    <div v-if="diagram.type === 'cubes_stack'" class="w-full flex flex-col items-center">
      <svg viewBox="0 0 360 200" class="max-w-full h-40 sm:h-48 drop-shadow-sm">
        <!-- Floor / Base ellipse -->
        <ellipse cx="180" cy="180" rx="140" ry="12" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5" />
        
        <!-- Tier 4 (Bottom - 4 cubes: idx 7, 8, 9, 10) -->
        <g transform="translate(105, 130)">
          <polygon points="20,0 40,11 20,22 0,11" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" />
          <polygon points="0,11 20,22 20,44 0,33" fill="#fb923c" stroke="#ea580c" stroke-width="1.5" />
          <polygon points="20,22 40,11 40,33 20,44" fill="#f97316" stroke="#c2410c" stroke-width="1.5" />
          <circle cx="20" cy="11" r="6" fill="#ffffff" />
          <text x="20" y="14" text-anchor="middle" class="font-black text-[9px] fill-amber-950">7</text>
        </g>
        <g transform="translate(155, 130)">
          <polygon points="20,0 40,11 20,22 0,11" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" />
          <polygon points="0,11 20,22 20,44 0,33" fill="#fb923c" stroke="#ea580c" stroke-width="1.5" />
          <polygon points="20,22 40,11 40,33 20,44" fill="#f97316" stroke="#c2410c" stroke-width="1.5" />
          <circle cx="20" cy="11" r="6" fill="#ffffff" />
          <text x="20" y="14" text-anchor="middle" class="font-black text-[9px] fill-amber-950">8</text>
        </g>
        <g transform="translate(205, 130)">
          <polygon points="20,0 40,11 20,22 0,11" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" />
          <polygon points="0,11 20,22 20,44 0,33" fill="#fb923c" stroke="#ea580c" stroke-width="1.5" />
          <polygon points="20,22 40,11 40,33 20,44" fill="#f97316" stroke="#c2410c" stroke-width="1.5" />
          <circle cx="20" cy="11" r="6" fill="#ffffff" />
          <text x="20" y="14" text-anchor="middle" class="font-black text-[9px] fill-amber-950">9</text>
        </g>
        <g transform="translate(255, 130)">
          <polygon points="20,0 40,11 20,22 0,11" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" />
          <polygon points="0,11 20,22 20,44 0,33" fill="#fb923c" stroke="#ea580c" stroke-width="1.5" />
          <polygon points="20,22 40,11 40,33 20,44" fill="#f97316" stroke="#c2410c" stroke-width="1.5" />
          <circle cx="20" cy="11" r="6" fill="#ffffff" />
          <text x="20" y="14" text-anchor="middle" class="font-black text-[9px] fill-amber-950">10</text>
        </g>

        <!-- Tier 3 (Middle-lower - 3 cubes: idx 4, 5, 6) -->
        <g transform="translate(130, 90)">
          <polygon points="20,0 40,11 20,22 0,11" fill="#fde047" stroke="#ca8a04" stroke-width="1.5" />
          <polygon points="0,11 20,22 20,44 0,33" fill="#fb923c" stroke="#ea580c" stroke-width="1.5" />
          <polygon points="20,22 40,11 40,33 20,44" fill="#f97316" stroke="#c2410c" stroke-width="1.5" />
          <circle cx="20" cy="11" r="6" fill="#ffffff" />
          <text x="20" y="14" text-anchor="middle" class="font-black text-[9px] fill-amber-950">4</text>
        </g>
        <g transform="translate(180, 90)">
          <polygon points="20,0 40,11 20,22 0,11" fill="#fde047" stroke="#ca8a04" stroke-width="1.5" />
          <polygon points="0,11 20,22 20,44 0,33" fill="#fb923c" stroke="#ea580c" stroke-width="1.5" />
          <polygon points="20,22 40,11 40,33 20,44" fill="#f97316" stroke="#c2410c" stroke-width="1.5" />
          <circle cx="20" cy="11" r="6" fill="#ffffff" />
          <text x="20" y="14" text-anchor="middle" class="font-black text-[9px] fill-amber-950">5</text>
        </g>
        <g transform="translate(230, 90)">
          <polygon points="20,0 40,11 20,22 0,11" fill="#fde047" stroke="#ca8a04" stroke-width="1.5" />
          <polygon points="0,11 20,22 20,44 0,33" fill="#fb923c" stroke="#ea580c" stroke-width="1.5" />
          <polygon points="20,22 40,11 40,33 20,44" fill="#f97316" stroke="#c2410c" stroke-width="1.5" />
          <circle cx="20" cy="11" r="6" fill="#ffffff" />
          <text x="20" y="14" text-anchor="middle" class="font-black text-[9px] fill-amber-950">6</text>
        </g>

        <!-- Tier 2 (Middle-upper - 2 cubes: idx 2, 3) -->
        <g transform="translate(155, 50)">
          <polygon points="20,0 40,11 20,22 0,11" fill="#facc15" stroke="#ca8a04" stroke-width="1.5" />
          <polygon points="0,11 20,22 20,44 0,33" fill="#f97316" stroke="#ea580c" stroke-width="1.5" />
          <polygon points="20,22 40,11 40,33 20,44" fill="#ea580c" stroke="#c2410c" stroke-width="1.5" />
          <circle cx="20" cy="11" r="6" fill="#ffffff" />
          <text x="20" y="14" text-anchor="middle" class="font-black text-[9px] fill-amber-950">2</text>
        </g>
        <g transform="translate(205, 50)">
          <polygon points="20,0 40,11 20,22 0,11" fill="#facc15" stroke="#ca8a04" stroke-width="1.5" />
          <polygon points="0,11 20,22 20,44 0,33" fill="#f97316" stroke="#ea580c" stroke-width="1.5" />
          <polygon points="20,22 40,11 40,33 20,44" fill="#ea580c" stroke="#c2410c" stroke-width="1.5" />
          <circle cx="20" cy="11" r="6" fill="#ffffff" />
          <text x="20" y="14" text-anchor="middle" class="font-black text-[9px] fill-amber-950">3</text>
        </g>

        <!-- Tier 1 (Top - 1 cube: idx 1) -->
        <g transform="translate(180, 10)">
          <polygon points="20,0 40,11 20,22 0,11" fill="#eab308" stroke="#a16207" stroke-width="1.5" />
          <polygon points="0,11 20,22 20,44 0,33" fill="#ea580c" stroke="#c2410c" stroke-width="1.5" />
          <polygon points="20,22 40,11 40,33 20,44" fill="#c2410c" stroke="#9a3412" stroke-width="1.5" />
          <circle cx="20" cy="11" r="6" fill="#ffffff" />
          <text x="20" y="14" text-anchor="middle" class="font-black text-[9px] fill-amber-950">1</text>
        </g>
      </svg>
    </div>

    <!-- ================================================================= -->
    <!-- 1b. THÁP KHỐI LẬP PHƯƠNG GHÉP THÊM (8 KHỐI + 4 KHỐI)              -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'cubes_add'" class="w-full flex flex-col items-center">
      <div class="flex items-center justify-center gap-3 sm:gap-5 flex-wrap my-1">
        <div class="px-4 py-2.5 bg-amber-50 border-2 border-amber-300 rounded-2xl flex flex-col items-center">
          <svg viewBox="0 0 110 76" class="w-24 h-16 drop-shadow-xs">
            <g transform="translate(10, 32)">
              <polygon points="15,0 30,8 15,16 0,8" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" />
              <polygon points="0,8 15,16 15,34 0,26" fill="#fb923c" stroke="#ea580c" stroke-width="1.5" />
              <polygon points="15,16 30,8 30,26 15,34" fill="#f97316" stroke="#c2410c" stroke-width="1.5" />
            </g>
            <g transform="translate(40, 32)">
              <polygon points="15,0 30,8 15,16 0,8" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" />
              <polygon points="0,8 15,16 15,34 0,26" fill="#fb923c" stroke="#ea580c" stroke-width="1.5" />
              <polygon points="15,16 30,8 30,26 15,34" fill="#f97316" stroke="#c2410c" stroke-width="1.5" />
            </g>
            <g transform="translate(70, 32)">
              <polygon points="15,0 30,8 15,16 0,8" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" />
              <polygon points="0,8 15,16 15,34 0,26" fill="#fb923c" stroke="#ea580c" stroke-width="1.5" />
              <polygon points="15,16 30,8 30,26 15,34" fill="#f97316" stroke="#c2410c" stroke-width="1.5" />
            </g>
            <g transform="translate(25, 10)">
              <polygon points="15,0 30,8 15,16 0,8" fill="#fde047" stroke="#ca8a04" stroke-width="1.5" />
              <polygon points="0,8 15,16 15,34 0,26" fill="#f97316" stroke="#ea580c" stroke-width="1.5" />
              <polygon points="15,16 30,8 30,26 15,34" fill="#ea580c" stroke="#c2410c" stroke-width="1.5" />
            </g>
            <g transform="translate(55, 10)">
              <polygon points="15,0 30,8 15,16 0,8" fill="#fde047" stroke="#ca8a04" stroke-width="1.5" />
              <polygon points="0,8 15,16 15,34 0,26" fill="#f97316" stroke="#ea580c" stroke-width="1.5" />
              <polygon points="15,16 30,8 30,26 15,34" fill="#ea580c" stroke="#c2410c" stroke-width="1.5" />
            </g>
          </svg>
          <span class="text-xs font-black text-amber-900 mt-1">Ban đầu: {{ diagram.initial || 8 }} khối</span>
        </div>

        <span class="text-2xl font-black text-amber-600">+</span>

        <div class="px-4 py-2.5 bg-sky-50 border-2 border-sky-300 rounded-2xl flex flex-col items-center">
          <svg viewBox="0 0 80 76" class="w-20 h-16 drop-shadow-xs">
            <g transform="translate(10, 22)">
              <polygon points="15,0 30,8 15,16 0,8" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5" />
              <polygon points="0,8 15,16 15,34 0,26" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5" />
              <polygon points="15,16 30,8 30,26 15,34" fill="#0284c7" stroke="#075985" stroke-width="1.5" />
            </g>
            <g transform="translate(40, 22)">
              <polygon points="15,0 30,8 15,16 0,8" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5" />
              <polygon points="0,8 15,16 15,34 0,26" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5" />
              <polygon points="15,16 30,8 30,26 15,34" fill="#0284c7" stroke="#075985" stroke-width="1.5" />
            </g>
          </svg>
          <span class="text-xs font-black text-sky-900 mt-1">Gắn thêm: {{ diagram.added || 4 }} khối</span>
        </div>
      </div>
    </div>

    <!-- ================================================================= -->
    <!-- 1c. MỘT HÌNH LẬP PHƯƠNG ĐƠN LẺ (MẶT / ĐỈNH / CẠNH / SƠN XANH)    -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'single_cube'" class="w-full flex flex-col items-center">
      <svg viewBox="0 0 180 155" class="w-36 h-32 sm:w-40 sm:h-36 drop-shadow-sm">
        <!-- Back hidden edges (dashed) -->
        <line x1="70" y1="30" x2="70" y2="95" :stroke="diagram.color === 'blue' ? '#1d4ed8' : '#94a3b8'" stroke-width="1.5" stroke-dasharray="4 3" />
        <line x1="35" y1="115" x2="70" y2="95" :stroke="diagram.color === 'blue' ? '#1d4ed8' : '#94a3b8'" stroke-width="1.5" stroke-dasharray="4 3" />
        <line x1="140" y1="115" x2="70" y2="95" :stroke="diagram.color === 'blue' ? '#1d4ed8' : '#94a3b8'" stroke-width="1.5" stroke-dasharray="4 3" />

        <!-- Top face -->
        <polygon
          points="70,30 140,30 105,50 35,50"
          :fill="diagram.color === 'blue' ? '#93c5fd' : '#fef08a'"
          :fill-opacity="diagram.color === 'blue' ? 0.85 : 0.7"
          :stroke="diagram.color === 'blue' ? '#1d4ed8' : '#b45309'"
          stroke-width="2.5"
          stroke-linejoin="round"
        />
        <!-- Front face -->
        <polygon
          points="35,50 105,50 105,115 35,115"
          :fill="diagram.color === 'blue' ? '#60a5fa' : '#fde047'"
          :fill-opacity="diagram.color === 'blue' ? 0.85 : 0.6"
          :stroke="diagram.color === 'blue' ? '#1d4ed8' : '#b45309'"
          stroke-width="2.5"
          stroke-linejoin="round"
        />
        <!-- Right face -->
        <polygon
          points="105,50 140,30 140,95 105,115"
          :fill="diagram.color === 'blue' ? '#3b82f6' : '#facc15'"
          :fill-opacity="diagram.color === 'blue' ? 0.85 : 0.65"
          :stroke="diagram.color === 'blue' ? '#1d4ed8' : '#b45309'"
          stroke-width="2.5"
          stroke-linejoin="round"
        />
        <!-- Vertices highlight dots -->
        <circle cx="70" cy="30" r="3" :fill="diagram.color === 'blue' ? '#1e3a8a' : '#78350f'" />
        <circle cx="140" cy="30" r="3" :fill="diagram.color === 'blue' ? '#1e3a8a' : '#78350f'" />
        <circle cx="105" cy="50" r="3" :fill="diagram.color === 'blue' ? '#1e3a8a' : '#78350f'" />
        <circle cx="35" cy="50" r="3" :fill="diagram.color === 'blue' ? '#1e3a8a' : '#78350f'" />
        <circle cx="35" cy="115" r="3" :fill="diagram.color === 'blue' ? '#1e3a8a' : '#78350f'" />
        <circle cx="105" cy="115" r="3" :fill="diagram.color === 'blue' ? '#1e3a8a' : '#78350f'" />
        <circle cx="140" cy="95" r="3" :fill="diagram.color === 'blue' ? '#1e3a8a' : '#78350f'" />
      </svg>
      <div v-if="diagram.caption" class="text-[11px] font-bold text-slate-600 italic mt-1">
        {{ diagram.caption }}
      </div>
    </div>

    <!-- ================================================================= -->
    <!-- 2. CÂN THĂNG BẰNG (HỖ TRỢ 1 CÂN HOẶC NHIỀU CÂN, ĐA DẠNG VẬT PHẨM)  -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'balance_scale'" class="w-full flex flex-col items-center gap-3">
      <div
        v-for="(sc, scIdx) in normalizedScales"
        :key="'scale_' + scIdx"
        class="w-full flex flex-col items-center"
      >
        <div class="flex items-end justify-center gap-2 sm:gap-4 w-full max-w-md px-2">
          <!-- Left Pan -->
          <div class="flex-1 flex flex-col items-center">
            <div class="flex items-end justify-center gap-1.5 flex-wrap min-h-[52px] px-2 pb-1">
              <div
                v-for="(item, i) in sc.left"
                :key="'l_' + i"
                class="flex flex-col items-center bg-white border-2 border-slate-300 rounded-xl px-2 py-1 shadow-xs"
              >
                <span class="text-xl sm:text-2xl leading-none">{{ item.icon }}</span>
                <span v-if="item.label" class="text-[10px] font-black text-slate-800 mt-0.5 whitespace-nowrap">{{ item.label }}</span>
              </div>
            </div>
            <div class="w-full h-2.5 bg-slate-500 rounded-b-full border border-slate-700"></div>
          </div>

          <!-- Balance Pivot -->
          <div class="flex flex-col items-center justify-end pb-1">
            <span class="text-xl sm:text-2xl font-black text-amber-600 mb-1">=</span>
            <div class="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[18px] border-b-amber-500"></div>
            <div class="w-10 h-2 bg-slate-700 rounded-full"></div>
          </div>

          <!-- Right Pan -->
          <div class="flex-1 flex flex-col items-center">
            <div class="flex items-end justify-center gap-1.5 flex-wrap min-h-[52px] px-2 pb-1">
              <div
                v-for="(item, i) in sc.right"
                :key="'r_' + i"
                class="flex flex-col items-center bg-white border-2 border-slate-300 rounded-xl px-2 py-1 shadow-xs"
              >
                <span class="text-xl sm:text-2xl leading-none">{{ item.icon }}</span>
                <span v-if="item.label" class="text-[10px] font-black text-slate-800 mt-0.5 whitespace-nowrap">{{ item.label }}</span>
              </div>
            </div>
            <div class="w-full h-2.5 bg-slate-500 rounded-b-full border border-slate-700"></div>
          </div>
        </div>
      </div>
      <div class="text-[11px] font-bold text-slate-500 italic">
        (Hai đĩa cân đang ở vị trí thăng bằng)
      </div>
    </div>

    <!-- ================================================================= -->
    <!-- 3. TOA TÀU QUY LUẬT DÃY SỐ (TỰ CO GIÃN THEO SỐ LƯỢNG TOA)         -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'train_sequence'" class="w-full flex flex-col items-center">
      <svg :viewBox="`0 0 ${trainSvgWidth} 120`" class="max-w-full h-28 sm:h-32 drop-shadow-sm">
        <!-- Railway Tracks -->
        <line x1="10" y1="98" :x2="trainSvgWidth - 10" y2="98" stroke="#64748b" stroke-width="3" />
        <line x1="10" y1="105" :x2="trainSvgWidth - 10" y2="105" stroke="#94a3b8" stroke-width="2.5" />
        <line
          v-for="t in Math.floor((trainSvgWidth - 20) / 20)"
          :key="'tie_'+t"
          :x1="t * 20"
          y1="94"
          :x2="t * 20"
          y2="110"
          stroke="#78350f"
          stroke-width="2.5"
        />

        <!-- Locomotive Engine (Left) -->
        <g transform="translate(15, 24)">
          <rect x="35" y="10" width="35" height="55" rx="4" fill="#dc2626" stroke="#991b1b" stroke-width="2" />
          <rect x="42" y="18" width="20" height="20" rx="3" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5" />
          <rect x="0" y="28" width="40" height="37" rx="6" fill="#2563eb" stroke="#1d4ed8" stroke-width="2" />
          <polygon points="10,28 8,10 22,10 20,28" fill="#1e293b" />
          <circle cx="15" cy="2" r="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
          <circle cx="28" cy="-5" r="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
          <circle cx="18" cy="68" r="9" fill="#0f172a" stroke="#e2e8f0" stroke-width="2" />
          <circle cx="52" cy="68" r="9" fill="#0f172a" stroke="#e2e8f0" stroke-width="2" />
          <circle cx="0" cy="45" r="4" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" />
        </g>

        <!-- Connecting Chain -->
        <line x1="85" y1="72" x2="100" y2="72" stroke="#475569" stroke-width="2.5" />

        <!-- Carriages with Numbers -->
        <g 
          v-for="(num, idx) in trainSeq" 
          :key="idx" 
          :transform="`translate(${100 + idx * 72}, 36)`"
        >
          <line x1="60" y1="36" x2="72" y2="36" stroke="#475569" stroke-width="2.5" />
          <rect 
            x="0" 
            y="5" 
            width="60" 
            height="48" 
            rx="8" 
            :fill="['#fef3c7', '#dcfce7', '#e0f2fe', '#fae8ff', '#ffedd5'][idx % 5]" 
            :stroke="['#d97706', '#16a34a', '#0284c7', '#9333ea', '#ea580c'][idx % 5]" 
            stroke-width="2" 
          />
          <rect x="6" y="10" width="14" height="12" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="1" />
          <rect x="40" y="10" width="14" height="12" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="1" />
          <text x="30" y="40" text-anchor="middle" class="font-black text-xl fill-slate-900 font-mono">{{ num }}</text>
          <circle cx="15" cy="56" r="7" fill="#1e293b" stroke="#e2e8f0" stroke-width="1.5" />
          <circle cx="45" cy="56" r="7" fill="#1e293b" stroke="#e2e8f0" stroke-width="1.5" />
        </g>

        <!-- Final Missing Question Mark Wagon -->
        <g :transform="`translate(${100 + trainSeq.length * 72}, 36)`">
          <rect x="0" y="5" width="60" height="48" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="2" stroke-dasharray="3 2" />
          <text x="30" y="38" text-anchor="middle" class="font-black text-2xl fill-rose-600 font-mono">?</text>
          <circle cx="15" cy="56" r="7" fill="#1e293b" stroke="#e2e8f0" stroke-width="1.5" />
          <circle cx="45" cy="56" r="7" fill="#1e293b" stroke="#e2e8f0" stroke-width="1.5" />
        </g>
      </svg>
    </div>

    <!-- ================================================================= -->
    <!-- 4. HÌNH VUÔNG 2 ĐƯỜNG CHÉO (HÌNH TAM GIÁC)                       -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'square_diagonals'" class="w-full flex flex-col items-center">
      <svg viewBox="0 0 200 190" class="w-40 h-40 drop-shadow-sm">
        <polygon points="100,95 30,25 170,25" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" />
        <polygon points="100,95 170,25 170,165" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5" />
        <polygon points="100,95 170,165 30,165" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5" />
        <polygon points="100,95 30,165 30,25" fill="#fbcfe8" stroke="#db2777" stroke-width="1.5" />

        <rect x="30" y="25" width="140" height="140" fill="none" stroke="#334155" stroke-width="2.5" rx="4" />
        <line x1="30" y1="25" x2="170" y2="165" stroke="#334155" stroke-width="2" />
        <line x1="170" y1="25" x2="30" y2="165" stroke="#334155" stroke-width="2" />

        <circle cx="30" cy="25" r="3.5" fill="#0f172a" />
        <text x="18" y="25" class="font-black text-xs fill-slate-900">A</text>
        <circle cx="170" cy="25" r="3.5" fill="#0f172a" />
        <text x="178" y="25" class="font-black text-xs fill-slate-900">B</text>
        <circle cx="170" cy="165" r="3.5" fill="#0f172a" />
        <text x="178" y="172" class="font-black text-xs fill-slate-900">C</text>
        <circle cx="30" cy="165" r="3.5" fill="#0f172a" />
        <text x="18" y="172" class="font-black text-xs fill-slate-900">D</text>
        <circle cx="100" cy="95" r="3.5" fill="#dc2626" />
        <text x="100" y="88" text-anchor="middle" class="font-black text-xs fill-rose-700">O</text>
      </svg>
    </div>

    <!-- ================================================================= -->
    <!-- 5. HÌNH CHỮ NHẬT CẮT XIÊN LÀM 3 PHẦN                             -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'composite_quadrilateral'" class="w-full flex flex-col items-center">
      <svg viewBox="0 0 320 150" class="max-w-full h-32 sm:h-36 drop-shadow-sm">
        <polygon points="30,20 100,20 80,130 30,130" fill="#f3e8ff" stroke="#7e22ce" stroke-width="2" />
        <polygon points="100,20 210,20 230,130 80,130" fill="#fef3c7" stroke="#b45309" stroke-width="2" />
        <polygon points="210,20 290,20 290,130 230,130" fill="#dcfce7" stroke="#15803d" stroke-width="2" />
        <rect x="30" y="20" width="260" height="110" fill="none" stroke="#1e293b" stroke-width="3" rx="6" />
        <text x="60" y="80" text-anchor="middle" class="font-black text-base fill-purple-900">1</text>
        <text x="155" y="80" text-anchor="middle" class="font-black text-base fill-amber-900">2</text>
        <text x="255" y="80" text-anchor="middle" class="font-black text-base fill-emerald-900">3</text>
      </svg>
    </div>

    <!-- ================================================================= -->
    <!-- 5b. TAM GIÁC ABC CÓ ĐOẠN THẲNG MN CẮT NGANG                      -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'triangle_with_horizontal'" class="w-full flex flex-col items-center">
      <svg viewBox="0 0 300 200" class="max-w-full h-36 sm:h-44 drop-shadow-sm">
        <!-- Upper triangle AMN -->
        <polygon points="150,25 100,98 200,98" fill="#fef3c7" stroke="#0369a1" stroke-width="2.5" stroke-linejoin="round" />
        <!-- Lower trapezoid BMNC -->
        <polygon points="100,98 200,98 250,170 50,170" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5" stroke-linejoin="round" />
        <!-- Outer Triangle ABC border -->
        <polygon points="150,25 50,170 250,170" fill="none" stroke="#0369a1" stroke-width="3" stroke-linejoin="round" />
        <!-- Horizontal Line MN -->
        <line x1="100" y1="98" x2="200" y2="98" stroke="#b45309" stroke-width="2.5" />

        <circle cx="150" cy="25" r="4" fill="#0284c7" />
        <text x="150" y="15" text-anchor="middle" class="font-black text-xs fill-sky-950">A</text>
        <circle cx="50" cy="170" r="4" fill="#0284c7" />
        <text x="38" y="182" text-anchor="middle" class="font-black text-xs fill-sky-950">B</text>
        <circle cx="250" cy="170" r="4" fill="#0284c7" />
        <text x="262" y="182" text-anchor="middle" class="font-black text-xs fill-sky-950">C</text>
        <circle cx="100" cy="98" r="3.5" fill="#b45309" />
        <text x="86" y="102" text-anchor="middle" class="font-black text-xs fill-amber-900">M</text>
        <circle cx="200" cy="98" r="3.5" fill="#b45309" />
        <text x="214" y="102" text-anchor="middle" class="font-black text-xs fill-amber-900">N</text>
      </svg>
    </div>

    <!-- ================================================================= -->
    <!-- 6. XẾP HÀNG TẬP THỂ DỤC (CHẾ ĐỘ ĐẾM SỐ / CHẾ ĐỘ VỊ TRÍ ? BẠN)     -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'lineup'" class="w-full flex flex-col items-center">
      <!-- Mode 1: Exact front & back counts given in prompt -->
      <div v-if="diagram.mode !== 'mystery'" class="flex items-center justify-center flex-wrap gap-1 sm:gap-2 my-1 py-1.5 px-3 bg-sky-50 border border-sky-200 rounded-2xl">
        <span class="text-[11px] font-bold text-sky-800">ĐẦU HÀNG ➡️</span>
        
        <div class="flex items-center gap-1">
          <div 
            v-for="i in (diagram.front || 4)" 
            :key="'f_'+i" 
            class="w-6 h-9 sm:w-7 sm:h-10 bg-sky-200 border border-sky-400 rounded-lg flex flex-col items-center justify-center text-[9px] font-bold text-sky-900"
          >
            <span>👦</span>
            <span>{{ i }}</span>
          </div>
        </div>

        <div class="px-2 py-1 bg-amber-400 border border-amber-600 rounded-xl text-center shadow-xs">
          <div class="text-base">👧</div>
          <div class="text-[10px] font-black text-amber-950 whitespace-nowrap">{{ diagram.name || 'Lan' }}</div>
        </div>

        <div class="flex items-center gap-1">
          <div 
            v-for="i in (diagram.back || 5)" 
            :key="'b_'+i" 
            class="w-6 h-9 sm:w-7 sm:h-10 bg-emerald-200 border border-emerald-400 rounded-lg flex flex-col items-center justify-center text-[9px] font-bold text-emerald-900"
          >
            <span>👧</span>
            <span>{{ i }}</span>
          </div>
        </div>

        <span class="text-[11px] font-bold text-emerald-800">⬅️ CUỐI HÀNG</span>
      </div>

      <!-- Mode 2: Mystery / Positional without spoiling answer -->
      <div v-else class="flex flex-col items-center gap-1.5 w-full max-w-lg">
        <div v-if="diagram.totalLabel" class="px-3 py-0.5 bg-indigo-100 border border-indigo-300 rounded-full text-[11px] font-black text-indigo-900">
          {{ diagram.totalLabel }}
        </div>
        <div class="flex items-center justify-center flex-wrap gap-1.5 sm:gap-2 py-2 px-3 bg-sky-50 border border-sky-200 rounded-2xl w-full">
          <span class="text-[11px] font-bold text-sky-800">ĐẦU HÀNG ➡️</span>

          <div class="px-2.5 py-1.5 bg-sky-100 border border-sky-300 rounded-xl text-[11px] font-bold text-sky-900 flex items-center gap-1">
            <span>👦👧</span>
            <span>{{ diagram.frontLabel || '? bạn' }}</span>
          </div>

          <div class="px-2.5 py-1 bg-amber-400 border border-amber-600 rounded-xl text-center shadow-xs">
            <div class="text-base leading-tight">🧑</div>
            <div class="text-[10px] font-black text-amber-950 whitespace-nowrap">{{ diagram.name }}</div>
          </div>

          <div class="px-2.5 py-1.5 bg-emerald-100 border border-emerald-300 rounded-xl text-[11px] font-bold text-emerald-900 flex items-center gap-1">
            <span>👦👧</span>
            <span>{{ diagram.backLabel || '? bạn' }}</span>
          </div>

          <span class="text-[11px] font-bold text-emerald-800">⬅️ CUỐI HÀNG</span>
        </div>
      </div>
    </div>

    <!-- ================================================================= -->
    <!-- 6b. ĐÀN VỊT BƠI TRÊN AO (KHÔNG TIẾT LỘ SỐ LƯỢNG)                  -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'ducks_pond'" class="w-full flex flex-col items-center">
      <div class="flex items-center justify-center gap-3 text-2xl my-1 px-4 py-2 bg-cyan-50 border border-cyan-200 rounded-xl">
        <span>🌊</span> <span>🦆</span> <span class="font-black text-lg text-cyan-800">❓ con vịt</span> <span>🌊</span>
      </div>
    </div>

    <!-- ================================================================= -->
    <!-- 7. CƯA KHÚC GỖ / THANH TRE (HỖ TRỢ SỐ ĐOẠN HOẶC SỐ LẦN CƯA)       -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'wood_cutting'" class="w-full flex flex-col items-center">
      <svg viewBox="0 0 400 110" class="max-w-full h-24 sm:h-28 drop-shadow-sm">
        <!-- Log Body (Wood or Bamboo) -->
        <rect
          x="30"
          y="32"
          width="340"
          height="38"
          :fill="diagram.material === 'bamboo' ? '#16a34a' : '#b45309'"
          :stroke="diagram.material === 'bamboo' ? '#14532d' : '#78350f'"
          stroke-width="2"
          rx="6"
        />
        <ellipse
          cx="30"
          cy="51"
          rx="8"
          ry="19"
          :fill="diagram.material === 'bamboo' ? '#4ade80' : '#d97706'"
          :stroke="diagram.material === 'bamboo' ? '#14532d' : '#78350f'"
          stroke-width="2"
        />
        <ellipse
          cx="30"
          cy="51"
          rx="4"
          ry="9"
          :fill="diagram.material === 'bamboo' ? '#bbf7d0' : '#f59e0b'"
        />
        
        <!-- Cut Marks -->
        <g v-for="c in woodCutCount" :key="'cut_'+c">
          <line 
            :x1="30 + c * (340 / (woodCutCount + 1))" 
            y1="20" 
            :x2="30 + c * (340 / (woodCutCount + 1))" 
            y2="82" 
            stroke="#ef4444" 
            stroke-width="2" 
            stroke-dasharray="4 3" 
          />
          <text 
            :x="30 + c * (340 / (woodCutCount + 1))" 
            y="17" 
            text-anchor="middle" 
            class="text-sm"
          >
            🪚
          </text>
        </g>

        <!-- Segment labels: Hide segment numbers if diagram.cuts is specified (when question asks how many pieces!) -->
        <template v-if="!diagram.cuts">
          <text 
            v-for="s in (diagram.parts || 5)" 
            :key="'seg_'+s" 
            :x="30 + (s - 0.5) * (340 / (diagram.parts || 5))" 
            y="56" 
            text-anchor="middle" 
            class="font-bold text-xs fill-amber-100"
          >
            Đoạn {{ s }}
          </text>
        </template>
        <template v-else>
          <text x="200" y="56" text-anchor="middle" class="font-bold text-xs fill-amber-100">
            Cưa {{ diagram.cuts }} lần ➔ Được ? đoạn gỗ
          </text>
        </template>
      </svg>
    </div>

    <!-- ================================================================= -->
    <!-- 7b. CẮT SỢI DÂY BẰNG KÉO                                          -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'rope_cutting'" class="w-full flex flex-col items-center">
      <svg viewBox="0 0 400 100" class="max-w-full h-24 sm:h-26 drop-shadow-sm">
        <line x1="25" y1="52" x2="375" y2="52" stroke="#0284c7" stroke-width="10" stroke-linecap="round" />
        <line x1="25" y1="52" x2="375" y2="52" stroke="#7dd3fc" stroke-width="4" stroke-dasharray="10 6" stroke-linecap="round" />

        <g v-for="c in ((diagram.parts || 6) - 1)" :key="'rcut_'+c">
          <line
            :x1="25 + c * (350 / (diagram.parts || 6))"
            y1="26"
            :x2="25 + c * (350 / (diagram.parts || 6))"
            y2="78"
            stroke="#e11d48"
            stroke-width="2"
            stroke-dasharray="4 3"
          />
          <text
            :x="25 + c * (350 / (diagram.parts || 6))"
            y="20"
            text-anchor="middle"
            class="text-sm"
          >
            ✂️
          </text>
        </g>

        <text
          v-for="s in (diagram.parts || 6)"
          :key="'rseg_'+s"
          :x="25 + (s - 0.5) * (350 / (diagram.parts || 6))"
          y="92"
          text-anchor="middle"
          class="font-bold text-[10px] fill-sky-900"
        >
          Đoạn {{ s }}
        </text>
      </svg>
    </div>

    <!-- ================================================================= -->
    <!-- 7c. TRỒNG CÂY TRÊN ĐOẠN ĐƯỜNG THẲNG                               -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'trees_road'" class="w-full flex flex-col items-center">
      <!-- Mode A: Known number of trees (asked for intervals) -->
      <div v-if="!diagram.length" class="w-full max-w-md flex flex-col items-center my-1">
        <div class="flex items-end justify-between w-full px-3">
          <div v-for="t in (diagram.trees || 5)" :key="'tree_'+t" class="flex flex-col items-center">
            <span class="text-2xl sm:text-3xl leading-none">🌳</span>
            <span class="text-[10px] font-bold text-emerald-900 mt-0.5">Cây {{ t }}</span>
          </div>
        </div>
        <div class="w-full h-2.5 bg-amber-700 rounded-full mt-1 border border-amber-900"></div>
      </div>

      <!-- Mode B: Road length and spacing given (asked how many trees) -->
      <div v-else class="w-full max-w-md flex flex-col items-center my-1">
        <div class="flex items-end justify-between w-full px-3">
          <div class="flex flex-col items-center">
            <span class="text-2xl sm:text-3xl leading-none">🌳</span>
            <span class="text-[10px] font-bold text-emerald-900">Đầu đường</span>
          </div>
          <div class="flex flex-col items-center mb-1">
            <span class="text-xs font-black text-amber-800 bg-amber-100 border border-amber-300 px-2.5 py-0.5 rounded-full">
              Đường dài {{ diagram.length }}m • Cách {{ diagram.interval }}m trồng 1 cây
            </span>
          </div>
          <div class="flex flex-col items-center">
            <span class="text-2xl sm:text-3xl leading-none">🌳</span>
            <span class="text-[10px] font-bold text-emerald-900">Cuối đường</span>
          </div>
        </div>
        <div class="w-full h-2.5 bg-amber-700 rounded-full mt-1 border border-amber-900"></div>
      </div>
    </div>

    <!-- ================================================================= -->
    <!-- 7d. SAN BẰNG / CHO NHẬN ĐỂ BẰNG NHAU (BI, DẦU, KẸO)               -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'equalize_items'" class="w-full flex flex-col items-center">
      <div class="flex items-center justify-center gap-3 sm:gap-5 flex-wrap my-1">
        <div class="px-4 py-2.5 bg-sky-50 border-2 border-sky-300 rounded-2xl flex flex-col items-center min-w-[115px]">
          <span class="text-2xl">{{ diagram.icon || '🔮' }}</span>
          <span class="text-xs font-black text-sky-900 mt-1">{{ diagram.label1 }}</span>
          <span class="text-sm font-black text-sky-700">{{ diagram.count1 }} {{ diagram.unit }}</span>
        </div>

        <div class="flex flex-col items-center text-amber-600 font-black">
          <span class="text-xs">Cho / Chuyển ?</span>
          <span class="text-xl">➡️</span>
          <span class="text-[11px] text-slate-500 font-bold">để bằng nhau</span>
        </div>

        <div class="px-4 py-2.5 bg-emerald-50 border-2 border-emerald-300 rounded-2xl flex flex-col items-center min-w-[115px]">
          <span class="text-2xl">{{ diagram.icon || '🔮' }}</span>
          <span class="text-xs font-black text-emerald-900 mt-1">{{ diagram.label2 }}</span>
          <span class="text-sm font-black text-emerald-700">{{ diagram.count2 }} {{ diagram.unit }}</span>
        </div>
      </div>
    </div>

    <!-- ================================================================= -->
    <!-- 8. ĐẾM CHÂN CON VẬT (HỖ TRỢ GÀ, CHÓ, THỎ, MÈO & CÂU ĐỐ ẨN SỐ)     -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'animals_legs'" class="w-full flex flex-col items-center gap-2">
      <div class="flex items-center justify-center flex-wrap gap-3 sm:gap-5 my-1">
        <div
          v-for="(grp, gIdx) in animalGroups"
          :key="'ag_' + gIdx"
          :class="[
            'p-2.5 border rounded-xl flex flex-col items-center text-center min-w-[100px]',
            gIdx % 2 === 0 ? 'bg-amber-50 border-amber-300 text-amber-900' : 'bg-emerald-50 border-emerald-300 text-emerald-900'
          ]"
        >
          <div class="text-2xl flex gap-1 flex-wrap justify-center">
            <template v-if="grp.count > 0">
              <span v-for="i in grp.count" :key="'an_' + gIdx + '_' + i">{{ grp.icon }}</span>
            </template>
            <template v-else>
              <span>{{ grp.icon }}</span>
              <span class="text-lg font-black text-rose-600">?</span>
            </template>
          </div>
          <span class="mt-1 text-xs font-bold">{{ grp.label }}</span>
        </div>
      </div>
      <div v-if="diagram.summary" class="px-3 py-1 bg-indigo-50 border border-indigo-200 rounded-full text-xs font-black text-indigo-900">
        {{ diagram.summary }}
      </div>
    </div>

    <!-- ================================================================= -->
    <!-- 9. MẶT ĐỒNG HỒ THỜI GIAN (1 ĐỒNG HỒ, 2 ĐỒNG HỒ, HOẶC KHOẢNG GIỜ)  -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'clock_face'" class="w-full flex flex-col items-center">
      <!-- Range mode (e.g. 1 giờ -> 4 giờ) -->
      <div v-if="diagram.mode === 'range'" class="flex items-center justify-center gap-3 sm:gap-4 my-1 flex-wrap">
        <div class="flex flex-col items-center">
          <svg viewBox="0 0 130 130" class="w-24 h-24 drop-shadow-sm">
            <circle cx="65" cy="65" r="60" fill="#ffffff" stroke="#0284c7" stroke-width="4.5" />
            <circle cx="65" cy="65" r="54" fill="#f0f9ff" />
            <text x="65" y="24" text-anchor="middle" class="font-black text-xs fill-sky-950">12</text>
            <text x="105" y="69" text-anchor="middle" class="font-black text-xs fill-sky-950">3</text>
            <text x="65" y="112" text-anchor="middle" class="font-black text-xs fill-sky-950">6</text>
            <text x="24" y="69" text-anchor="middle" class="font-black text-xs fill-sky-950">9</text>
            <line x1="65" y1="65" x2="65" y2="28" stroke="#0369a1" stroke-width="3" stroke-linecap="round" />
            <line
              x1="65"
              y1="65"
              :x2="65 + 24 * Math.sin((diagram.fromHour || 1) * 30 * Math.PI / 180)"
              :y2="65 - 24 * Math.cos((diagram.fromHour || 1) * 30 * Math.PI / 180)"
              stroke="#ef4444"
              stroke-width="4"
              stroke-linecap="round"
            />
            <circle cx="65" cy="65" r="4.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.5" />
          </svg>
          <span class="text-xs font-black text-sky-900 mt-1">{{ diagram.fromHour || 1 }} giờ (🔔)</span>
        </div>

        <div class="flex flex-col items-center text-amber-600 font-black">
          <span class="text-xs">đến</span>
          <span class="text-xl">➡️</span>
        </div>

        <div class="flex flex-col items-center">
          <svg viewBox="0 0 130 130" class="w-24 h-24 drop-shadow-sm">
            <circle cx="65" cy="65" r="60" fill="#ffffff" stroke="#0284c7" stroke-width="4.5" />
            <circle cx="65" cy="65" r="54" fill="#f0f9ff" />
            <text x="65" y="24" text-anchor="middle" class="font-black text-xs fill-sky-950">12</text>
            <text x="105" y="69" text-anchor="middle" class="font-black text-xs fill-sky-950">3</text>
            <text x="65" y="112" text-anchor="middle" class="font-black text-xs fill-sky-950">6</text>
            <text x="24" y="69" text-anchor="middle" class="font-black text-xs fill-sky-950">9</text>
            <line x1="65" y1="65" x2="65" y2="28" stroke="#0369a1" stroke-width="3" stroke-linecap="round" />
            <line
              x1="65"
              y1="65"
              :x2="65 + 24 * Math.sin((diagram.toHour || 4) * 30 * Math.PI / 180)"
              :y2="65 - 24 * Math.cos((diagram.toHour || 4) * 30 * Math.PI / 180)"
              stroke="#ef4444"
              stroke-width="4"
              stroke-linecap="round"
            />
            <circle cx="65" cy="65" r="4.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.5" />
          </svg>
          <span class="text-xs font-black text-sky-900 mt-1">{{ diagram.toHour || 4 }} giờ (🔔)</span>
        </div>
      </div>

      <!-- Two-clock transition (e.g. 9 giờ sáng -> 2 giờ chiều, ? giờ) -->
      <div v-else-if="diagram.toHour !== undefined" class="flex items-center justify-center gap-3 sm:gap-4 my-1 flex-wrap">
        <div class="flex flex-col items-center">
          <svg viewBox="0 0 130 130" class="w-24 h-24 drop-shadow-sm">
            <circle cx="65" cy="65" r="60" fill="#ffffff" stroke="#0284c7" stroke-width="4.5" />
            <circle cx="65" cy="65" r="54" fill="#f0f9ff" />
            <text x="65" y="24" text-anchor="middle" class="font-black text-xs fill-sky-950">12</text>
            <text x="105" y="69" text-anchor="middle" class="font-black text-xs fill-sky-950">3</text>
            <text x="65" y="112" text-anchor="middle" class="font-black text-xs fill-sky-950">6</text>
            <text x="24" y="69" text-anchor="middle" class="font-black text-xs fill-sky-950">9</text>
            <line x1="65" y1="65" x2="65" y2="28" stroke="#0369a1" stroke-width="3" stroke-linecap="round" />
            <line
              x1="65"
              y1="65"
              :x2="65 + 24 * Math.sin((diagram.hour || 9) * 30 * Math.PI / 180)"
              :y2="65 - 24 * Math.cos((diagram.hour || 9) * 30 * Math.PI / 180)"
              stroke="#ef4444"
              stroke-width="4"
              stroke-linecap="round"
            />
            <circle cx="65" cy="65" r="4.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.5" />
          </svg>
          <span class="text-xs font-bold text-slate-600 mt-1">{{ diagram.fromLabel || `${diagram.hour} giờ` }}</span>
        </div>

        <div class="flex flex-col items-center text-rose-600 font-black">
          <span class="text-xs">+ ? giờ</span>
          <span class="text-xl">➡️</span>
        </div>

        <div class="flex flex-col items-center">
          <svg viewBox="0 0 130 130" class="w-24 h-24 drop-shadow-sm">
            <circle cx="65" cy="65" r="60" fill="#ffffff" stroke="#0284c7" stroke-width="4.5" />
            <circle cx="65" cy="65" r="54" fill="#f0f9ff" />
            <text x="65" y="24" text-anchor="middle" class="font-black text-xs fill-sky-950">12</text>
            <text x="105" y="69" text-anchor="middle" class="font-black text-xs fill-sky-950">3</text>
            <text x="65" y="112" text-anchor="middle" class="font-black text-xs fill-sky-950">6</text>
            <text x="24" y="69" text-anchor="middle" class="font-black text-xs fill-sky-950">9</text>
            <line x1="65" y1="65" x2="65" y2="28" stroke="#0369a1" stroke-width="3" stroke-linecap="round" />
            <line
              x1="65"
              y1="65"
              :x2="65 + 24 * Math.sin(diagram.toHour * 30 * Math.PI / 180)"
              :y2="65 - 24 * Math.cos(diagram.toHour * 30 * Math.PI / 180)"
              stroke="#ef4444"
              stroke-width="4"
              stroke-linecap="round"
            />
            <circle cx="65" cy="65" r="4.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.5" />
          </svg>
          <span class="text-xs font-bold text-slate-600 mt-1">{{ diagram.toLabel || `${diagram.toHour} giờ` }}</span>
        </div>
      </div>

      <!-- Standard single clock -->
      <svg v-else viewBox="0 0 130 130" class="w-28 h-28 drop-shadow-sm">
        <circle cx="65" cy="65" r="60" fill="#ffffff" stroke="#0284c7" stroke-width="4.5" />
        <circle cx="65" cy="65" r="54" fill="#f0f9ff" />
        
        <text x="65" y="24" text-anchor="middle" class="font-black text-xs fill-sky-950">12</text>
        <text x="105" y="69" text-anchor="middle" class="font-black text-xs fill-sky-950">3</text>
        <text x="65" y="112" text-anchor="middle" class="font-black text-xs fill-sky-950">6</text>
        <text x="24" y="69" text-anchor="middle" class="font-black text-xs fill-sky-950">9</text>

        <!-- Long Minute Hand (to 12) -->
        <line x1="65" y1="65" x2="65" y2="28" stroke="#0369a1" stroke-width="3" stroke-linecap="round" />
        <!-- Short Hour Hand -->
        <line 
          x1="65" 
          y1="65" 
          :x2="65 + 24 * Math.sin((diagram.hour || 9) * 30 * Math.PI / 180)" 
          :y2="65 - 24 * Math.cos((diagram.hour || 9) * 30 * Math.PI / 180)" 
          stroke="#ef4444" 
          stroke-width="4" 
          stroke-linecap="round" 
        />
        <circle cx="65" cy="65" r="4.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.5" />
      </svg>
    </div>

    <!-- ================================================================= -->
    <!-- 10. TỜ LỊCH THỜI GIAN (KHỚP THỨ, NGÀY, HƯỚNG TUẦN TRƯỚC/SAU)      -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'calendar_day'" class="w-full flex flex-col items-center">
      <div class="flex items-center justify-center gap-3 sm:gap-5 my-1 flex-wrap">
        <div class="w-28 bg-white border-2 border-rose-500 rounded-xl overflow-hidden shadow-xs flex flex-col items-center">
          <div class="w-full bg-rose-600 text-white text-center py-0.5 font-bold text-[11px]">
            {{ diagram.weekday || 'Thứ Ba' }}
          </div>
          <div class="py-2 text-xl font-black text-slate-800">
            {{ diagram.day !== undefined ? diagram.day : 8 }}
          </div>
        </div>

        <div class="flex flex-col items-center text-rose-500 font-bold">
          <span v-if="diagram.targetLabel" class="text-[11px] text-rose-700 mb-0.5">{{ diagram.targetLabel }}</span>
          <span class="text-xl">{{ diagram.direction === 'prev' ? '⬅️' : '➡️' }}</span>
        </div>

        <div class="w-28 bg-rose-50/70 border-2 border-dashed border-rose-400 rounded-xl overflow-hidden flex flex-col items-center">
          <div class="w-full bg-rose-400 text-white text-center py-0.5 font-bold text-[11px]">
            {{ diagram.targetWeekday || diagram.weekday || 'Thứ Ba' }}
          </div>
          <div class="py-2 text-xl font-black text-rose-500">
            {{ diagram.targetDay !== undefined ? diagram.targetDay : '?' }}
          </div>
        </div>
      </div>
    </div>

    <!-- ================================================================= -->
    <!-- 11. SO SÁNH CHIỀU CAO CON VẬT                                     -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'animals_height'" class="w-full flex flex-col items-center">
      <div class="flex items-end justify-center gap-4 sm:gap-6 my-1">
        <div class="flex flex-col items-center">
          <span class="text-4xl">🐘</span>
          <div class="w-16 h-14 bg-amber-200 border border-amber-400 rounded-t-lg flex items-center justify-center">
            <span class="font-bold text-[11px] text-amber-950">Voi</span>
          </div>
        </div>
        <div class="flex flex-col items-center">
          <span class="text-3xl">🐅</span>
          <div class="w-16 h-10 bg-orange-200 border border-orange-400 rounded-t-lg flex items-center justify-center">
            <span class="font-bold text-[11px] text-orange-950">Hổ</span>
          </div>
        </div>
        <div class="flex flex-col items-center">
          <span class="text-2xl">🐻</span>
          <div class="w-16 h-6 bg-slate-200 border border-slate-400 rounded-t-lg flex items-center justify-center">
            <span class="font-bold text-[11px] text-slate-950">Gấu</span>
          </div>
        </div>
      </div>
    </div>

    <!-- ================================================================= -->
    <!-- 11b. SO SÁNH LOGIC TỔNG QUÁT (KHÔNG TIẾT LỘ ĐÁP ÁN)               -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'logic_comparison'" class="w-full flex flex-col items-center">
      <div class="flex items-center justify-center gap-2 sm:gap-3 flex-wrap my-1">
        <div
          v-for="(item, idx) in (diagram.items || [])"
          :key="'lc_' + idx"
          class="px-3 py-2 bg-white border-2 border-indigo-200 rounded-xl flex items-center gap-1.5 shadow-xs"
        >
          <span class="text-xl">{{ item.icon }}</span>
          <span class="text-xs sm:text-sm font-black text-slate-800">{{ item.label }}</span>
        </div>
      </div>
    </div>

    <!-- ================================================================= -->
    <!-- 12. ĐỐ MẸO MÈO VÀ CHUỘT                                           -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'cat_mouse'" class="w-full flex flex-col items-center">
      <div class="flex items-center justify-center gap-3 text-3xl my-1 p-2 bg-purple-50/70 border border-purple-200 rounded-xl">
        <span>🐱</span> <span>🐟</span> <span>🐭</span>
      </div>
    </div>

    <!-- ================================================================= -->
    <!-- 13. PHƯƠNG TRÌNH HOA QUẢ TƯ DUY (HỖ TRỢ 2-3 DÒNG & 2-3 QUẢ TÁO)  -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'fruit_equation'" class="w-full flex flex-col items-center space-y-1.5">
      <div
        v-for="(eq, idx) in normalizedFruitEquations"
        :key="'feq_' + idx"
        class="px-4 py-1.5 bg-amber-50 border border-amber-300 rounded-xl flex items-center justify-center gap-2 text-xl font-bold"
      >
        <template v-for="(fruit, fIdx) in eq.lhs" :key="'f_' + idx + '_' + fIdx">
          <span v-if="fIdx > 0">+</span>
          <span>{{ fruit }}</span>
        </template>
        <span>=</span>
        <span :class="[idx === 0 ? 'text-rose-600' : idx === 1 ? 'text-amber-600' : 'text-emerald-600', 'font-mono']">
          {{ eq.rhs }}
        </span>
      </div>
    </div>

    <!-- ================================================================= -->
    <!-- 14. CHIA ĐỒ VẬT (HIỂN THỊ ĐÚNG TỔNG SỐ, VẬT PHẨM VÀ SỐ NHÓM)      -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'candy_sharing'" class="w-full flex flex-col items-center">
      <div class="flex items-center justify-center gap-3 flex-wrap my-1 px-4 py-2.5 bg-pink-50/80 border border-pink-200 rounded-2xl">
        <div class="flex items-center gap-1.5 bg-white px-3 py-1 rounded-xl border border-pink-200">
          <span class="text-xl">{{ diagram.itemIcon || '🍬' }}</span>
          <span class="text-xs sm:text-sm font-black text-pink-900">
            {{ diagram.total || 14 }} {{ diagram.itemName || 'viên kẹo' }}
          </span>
        </div>
        <span class="text-pink-600 font-black">➗ chia đều</span>
        <div class="flex items-center gap-1.5 bg-white px-3 py-1 rounded-xl border border-pink-200">
          <span class="text-xs sm:text-sm font-black text-indigo-900">
            {{ diagram.groups || 3 }} {{ diagram.groupName || 'bạn' }}
          </span>
        </div>
        <span class="text-xs font-black text-rose-600">➔ Thừa ?</span>
      </div>
    </div>

    <!-- ================================================================= -->
    <!-- CÁC HÌNH HỌC KHÁC: SPLIT RECT, APEX TRIANGLE, POLYLINE            -->
    <!-- ================================================================= -->
    <svg 
      v-else-if="diagram.type === 'split_rect'" 
      :viewBox="`0 0 ${diagram.count * 80 + 40} 120`" 
      class="max-w-full h-24 sm:h-30 drop-shadow-sm"
    >
      <g transform="translate(20, 20)">
        <rect
          x="0"
          y="0"
          :width="diagram.count * 80"
          height="80"
          fill="#fef3c7"
          stroke="#b45309"
          stroke-width="3"
          rx="10"
        />
        <line
          v-for="i in diagram.count - 1"
          :key="i"
          :x1="i * 80"
          y1="0"
          :x2="i * 80"
          y2="80"
          stroke="#b45309"
          stroke-width="2.5"
        />
        <text
          v-for="i in diagram.count"
          :key="'txt_' + i"
          :x="(i - 1) * 80 + 40"
          y="48"
          text-anchor="middle"
          dominant-baseline="middle"
          class="font-bold text-xl fill-amber-900"
        >
          ({{ i }})
        </text>
      </g>
    </svg>

    <svg 
      v-else-if="diagram.type === 'apex_triangle'" 
      viewBox="0 0 360 210" 
      class="max-w-full h-36 sm:h-44 drop-shadow-sm"
    >
      <polygon
        points="180,25 40,175 320,175"
        fill="#e0f2fe"
        stroke="#0369a1"
        stroke-width="3"
        stroke-linejoin="round"
      />
      <line
        v-for="(seg, idx) in internalLines"
        :key="idx"
        x1="180"
        y1="25"
        :x2="seg.x"
        y2="175"
        stroke="#0369a1"
        stroke-width="2"
      />
      <circle cx="180" cy="25" r="4" fill="#0284c7" />
      <text x="180" y="14" text-anchor="middle" class="font-black text-xs fill-sky-950">A</text>
      <circle cx="40" cy="175" r="4" fill="#0284c7" />
      <text x="35" y="196" text-anchor="middle" class="font-black text-xs fill-sky-950">B</text>
      <circle cx="320" cy="175" r="4" fill="#0284c7" />
      <text x="325" y="196" text-anchor="middle" class="font-black text-xs fill-sky-950">C</text>
      <g v-for="(seg, idx) in internalLines" :key="'p_' + idx">
        <circle :cx="seg.x" cy="175" r="3.5" fill="#0284c7" />
        <text :x="seg.x" y="196" text-anchor="middle" class="font-bold text-xs fill-sky-900">{{ seg.label }}</text>
      </g>
    </svg>

    <svg 
      v-else-if="diagram.type === 'triangle_perimeter'" 
      viewBox="0 0 340 210" 
      class="max-w-full h-36 sm:h-44 drop-shadow-sm"
    >
      <polygon
        points="140,35 50,175 290,175"
        fill="#ecfdf5"
        stroke="#047857"
        stroke-width="3"
        stroke-linejoin="round"
      />
      <text x="140" y="24" text-anchor="middle" class="font-black text-xs fill-emerald-950">A</text>
      <text x="36" y="188" text-anchor="middle" class="font-black text-xs fill-emerald-950">B</text>
      <text x="305" y="188" text-anchor="middle" class="font-black text-xs fill-emerald-950">C</text>
      <rect x="65" y="85" width="65" height="22" rx="6" fill="#ffffff" stroke="#10b981" stroke-width="1.5" />
      <text x="97" y="100" text-anchor="middle" class="font-bold text-xs fill-emerald-900">{{ diagram.a }} {{ diagram.unit || 'cm' }}</text>
      <rect x="200" y="85" width="65" height="22" rx="6" fill="#ffffff" stroke="#10b981" stroke-width="1.5" />
      <text x="232" y="100" text-anchor="middle" class="font-bold text-xs fill-emerald-900">{{ diagram.b }} {{ diagram.unit || 'cm' }}</text>
      <rect x="135" y="182" width="65" height="22" rx="6" fill="#ffffff" stroke="#10b981" stroke-width="1.5" />
      <text x="167" y="197" text-anchor="middle" class="font-bold text-xs fill-emerald-900">{{ diagram.c }} {{ diagram.unit || 'cm' }}</text>
    </svg>

    <svg 
      v-else-if="diagram.type === 'polyline'" 
      viewBox="0 0 380 170" 
      class="max-w-full h-28 sm:h-36 drop-shadow-sm"
    >
      <polyline
        points="40,130 140,45 240,130 340,55"
        fill="none"
        stroke="#d97706"
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <circle cx="40" cy="130" r="4.5" fill="#b45309" />
      <text x="40" y="152" text-anchor="middle" class="font-black text-xs fill-amber-950">A</text>
      <circle cx="140" cy="45" r="4.5" fill="#b45309" />
      <text x="140" y="30" text-anchor="middle" class="font-black text-xs fill-amber-950">B</text>
      <circle cx="240" cy="130" r="4.5" fill="#b45309" />
      <text x="240" y="152" text-anchor="middle" class="font-black text-xs fill-amber-950">C</text>
      <circle cx="340" cy="55" r="4.5" fill="#b45309" />
      <text x="340" y="40" text-anchor="middle" class="font-black text-xs fill-amber-950">D</text>
      <rect x="65" y="75" width="55" height="20" rx="5" fill="#ffffff" stroke="#f59e0b" stroke-width="1.5" />
      <text x="92" y="89" text-anchor="middle" class="font-bold text-xs fill-amber-900">{{ diagram.d1 }} cm</text>
      <rect x="165" y="98" width="55" height="20" rx="5" fill="#ffffff" stroke="#f59e0b" stroke-width="1.5" />
      <text x="192" y="112" text-anchor="middle" class="font-bold text-xs fill-amber-900">{{ diagram.d2 }} cm</text>
      <rect x="265" y="75" width="55" height="20" rx="5" fill="#ffffff" stroke="#f59e0b" stroke-width="1.5" />
      <text x="292" y="89" text-anchor="middle" class="font-bold text-xs fill-amber-900">{{ diagram.d3 }} cm</text>
    </svg>

    <!-- ================================================================= -->
    <!-- 15. CÂN BẰNG VẾ TRÁI = VẾ PHẢI (TÌM THÀNH PHẦN CHƯA BIẾT)         -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'equation_balance'" class="w-full flex flex-col items-center">
      <svg viewBox="0 0 340 120" class="max-w-full h-28 drop-shadow-sm">
        <polygon points="170,55 155,105 185,105" fill="#64748b" />
        <line x1="60" y1="55" x2="280" y2="55" stroke="#1e293b" stroke-width="6" stroke-linecap="round" />
        <circle cx="170" cy="55" r="7" fill="#f59e0b" />
        <line x1="80" y1="55" x2="60" y2="90" stroke="#94a3b8" stroke-width="2" />
        <line x1="80" y1="55" x2="100" y2="90" stroke="#94a3b8" stroke-width="2" />
        <ellipse cx="80" cy="92" rx="35" ry="8" fill="#3b82f6" />
        <text x="80" y="86" font-size="13" font-weight="900" fill="#fff" text-anchor="middle">VẾ TRÁI</text>
        <line x1="260" y1="55" x2="240" y2="90" stroke="#94a3b8" stroke-width="2" />
        <line x1="260" y1="55" x2="280" y2="90" stroke="#94a3b8" stroke-width="2" />
        <ellipse cx="260" cy="92" rx="35" ry="8" fill="#10b981" />
        <text x="260" y="86" font-size="13" font-weight="900" fill="#fff" text-anchor="middle">VẾ PHẢI</text>
        <rect x="100" y="8" width="140" height="32" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="2" />
        <text x="170" y="29" font-size="15" font-weight="900" fill="#b45309" text-anchor="middle">CÂN BẰNG</text>
      </svg>
    </div>

    <!-- ================================================================= -->
    <!-- 16. TIA SỐ & QUY LUẬT BƯỚC NHẢY                                   -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'number_line_jumps'" class="w-full flex flex-col items-center">
      <svg viewBox="0 0 640 115" class="max-w-full h-24 sm:h-28 drop-shadow-sm">
        <line x1="20" y1="60" x2="620" y2="60" stroke="#1e40af" stroke-width="4" stroke-linecap="round" />
        <polygon points="625,60 612,52 612,68" fill="#1e40af" />

        <g v-for="pt in numberLinePoints" :key="'nl_' + pt.idx">
          <path
            v-if="pt.hasJump"
            :d="`M ${pt.x} 50 Q ${pt.midX} 15 ${pt.nextX} 50`"
            fill="none"
            stroke="#f59e0b"
            stroke-width="2.5"
            stroke-dasharray="4,3"
          />
          <text
            v-if="pt.hasJump"
            :x="pt.midX"
            y="22"
            font-size="13"
            font-weight="800"
            fill="#d97706"
            text-anchor="middle"
          >
            +{{ diagram.step }}
          </text>
          <line :x1="pt.x" y1="50" :x2="pt.x" y2="70" stroke="#1e293b" stroke-width="3" stroke-linecap="round" />
          <template v-if="pt.isHidden">
            <rect :x="pt.x - 22" y="76" width="44" height="28" rx="6" fill="#ef4444" />
            <text :x="pt.x" y="95" font-size="16" font-weight="900" fill="#fff" text-anchor="middle">?</text>
          </template>
          <text v-else :x="pt.x" y="96" font-size="16" font-weight="800" fill="#1e3a8a" text-anchor="middle">
            {{ pt.val }}
          </text>
        </g>
      </svg>
    </div>

    <!-- ================================================================= -->
    <!-- 17. BẢNG ĐIỂM 4 HỌC SINH (SO SÁNH & SẮP XẾP)                      -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'student_scores'" class="w-full flex flex-col items-center">
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-lg my-1">
        <div
          v-for="(st, idx) in (diagram.students || [])"
          :key="'st_' + idx"
          class="p-2.5 bg-white border-2 border-slate-300 rounded-2xl flex flex-col items-center shadow-xs"
        >
          <span class="text-2xl">{{ st.avatar }}</span>
          <span class="font-black text-sm text-sky-900 mt-0.5">{{ st.name }}</span>
          <span class="mt-1 px-2.5 py-0.5 bg-amber-100 text-amber-900 rounded-lg text-xs font-black">
            {{ st.score }} điểm
          </span>
        </div>
      </div>
    </div>

    <!-- ================================================================= -->
    <!-- 18. ĐẾM HÌNH PHẲNG (LÂU ĐÀI / NGÔI NHÀ HÌNH HỌC)                  -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'house_shapes'" class="w-full flex flex-col items-center">
      <svg v-if="diagram.variant === 'castle_triangles'" viewBox="0 0 340 200" class="max-w-full h-44 drop-shadow-sm">
        <rect width="340" height="200" fill="#f8fafc" rx="12" />
        <rect x="90" y="90" width="160" height="90" fill="#93c5fd" stroke="#1e40af" stroke-width="2.5" />
        <rect x="150" y="125" width="40" height="55" fill="#f59e0b" stroke="#1e293b" stroke-width="2" />
        <rect x="105" y="110" width="28" height="28" fill="#fef08a" stroke="#1e293b" stroke-width="1.5" />
        <rect x="207" y="110" width="28" height="28" fill="#fef08a" stroke="#1e293b" stroke-width="1.5" />
        <polygon points="170,30 70,90 270,90" fill="#fca5a5" stroke="#dc2626" stroke-width="2.5" />
        <line x1="170" y1="30" x2="170" y2="90" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="2,2" />
        <line x1="110" y1="20" x2="110" y2="65" stroke="#1e293b" stroke-width="2" />
        <polygon points="110,20 140,32 110,44" fill="#10b981" stroke="#047857" stroke-width="2" />
        <line x1="230" y1="20" x2="230" y2="65" stroke="#1e293b" stroke-width="2" />
        <polygon points="230,20 260,32 230,44" fill="#a855f7" stroke="#7e22ce" stroke-width="2" />
      </svg>

      <svg v-else viewBox="0 0 340 200" class="max-w-full h-44 drop-shadow-sm">
        <rect width="340" height="200" fill="#f8fafc" rx="12" />
        <polygon points="170,20 60,70 280,70" fill="#fca5a5" stroke="#dc2626" stroke-width="2.5" />
        <rect x="75" y="70" width="190" height="115" fill="#e0f2fe" stroke="#0284c7" stroke-width="3" />
        <rect x="95" y="110" width="45" height="75" fill="#fbcfe8" stroke="#db2777" stroke-width="2.5" />
        <circle cx="132" cy="148" r="3" fill="#be185d" />
        <rect x="175" y="95" width="70" height="70" fill="#fef08a" stroke="#ca8a04" stroke-width="3" />
        <line x1="210" y1="95" x2="210" y2="165" stroke="#ca8a04" stroke-width="2" />
        <line x1="175" y1="130" x2="245" y2="130" stroke="#ca8a04" stroke-width="2" />
      </svg>
    </div>

    <!-- ================================================================= -->
    <!-- 19. ĐẾM KHỐI LẬP PHƯƠNG 3D ISOMETRIC NHIỀU TẦNG                   -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'cubes_3d_hidden'" class="w-full flex flex-col items-center">
      <div class="w-full flex justify-center" v-html="cubes3DSvg"></div>
    </div>

    <!-- ================================================================= -->
    <!-- 20. HÌNH KHAI TRIỂN KHỐI LẬP PHƯƠNG (CUBE NET)                    -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'cube_net'" class="w-full flex flex-col items-center">
      <svg viewBox="0 0 280 170" class="max-w-full h-40 drop-shadow-sm">
        <rect width="280" height="170" fill="#f8fafc" rx="12" />
        <!-- Top -->
        <rect x="100" y="12" width="45" height="45" fill="#fef3c7" stroke="#b45309" stroke-width="2" />
        <text x="122" y="42" font-size="20" text-anchor="middle">{{ (diagram.faces || [])[0] }}</text>
        <!-- Middle Row: Left, Front, Right, Back -->
        <rect x="55" y="57" width="45" height="45" fill="#fef3c7" stroke="#b45309" stroke-width="2" />
        <text x="77" y="87" font-size="20" text-anchor="middle">{{ (diagram.faces || [])[1] }}</text>
        <rect x="100" y="57" width="45" height="45" fill="#fef3c7" stroke="#b45309" stroke-width="2" />
        <text x="122" y="87" font-size="20" text-anchor="middle">{{ (diagram.faces || [])[2] }}</text>
        <rect x="145" y="57" width="45" height="45" fill="#fef3c7" stroke="#b45309" stroke-width="2" />
        <text x="167" y="87" font-size="20" text-anchor="middle">{{ (diagram.faces || [])[3] }}</text>
        <rect x="190" y="57" width="45" height="45" fill="#fef3c7" stroke="#b45309" stroke-width="2" />
        <text x="212" y="87" font-size="20" text-anchor="middle">{{ (diagram.faces || [])[4] }}</text>
        <!-- Bottom -->
        <rect x="100" y="102" width="45" height="45" fill="#fef3c7" stroke="#b45309" stroke-width="2" />
        <text x="122" y="132" font-size="20" text-anchor="middle">{{ (diagram.faces || [])[5] }}</text>
      </svg>
    </div>

    <!-- ================================================================= -->
    <!-- 21. QUẦY HÀNG MUA SẮM BẢNG GIÁ                                    -->
    <!-- ================================================================= -->
    <div v-else-if="diagram.type === 'shop_shelf'" class="w-full flex flex-col items-center">
      <div class="w-full max-w-xl">
        <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 px-2">
          <div
            v-for="(item, idx) in (diagram.items || [])"
            :key="'shop_' + idx"
            class="bg-white border-2 border-slate-200 rounded-2xl p-2 flex flex-col items-center text-center shadow-xs"
          >
            <span class="text-2xl sm:text-3xl leading-none">{{ item.icon }}</span>
            <span class="text-[11px] font-black text-slate-700 mt-1 leading-tight">{{ item.name }}</span>
            <span class="mt-1 px-2 py-0.5 bg-rose-100 text-rose-700 rounded-md text-[11px] font-black">
              {{ item.price }}.000đ
            </span>
          </div>
        </div>
        <div class="w-full h-3 bg-amber-600 rounded-full mt-1.5 border-b-4 border-amber-800"></div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { computed } from 'vue'
import { renderCubes3DHiddenSVG } from '../utils/isometricSvg'

const props = defineProps({
  diagram: {
    type: Object,
    required: true
  }
})

// Dynamic train sequence sizing
const trainSeq = computed(() => props.diagram.seq || [2, 4, 6, 8])
const trainSvgWidth = computed(() => Math.max(460, 100 + (trainSeq.value.length + 1) * 72 + 16))

// Wood cutting cut count (supports either `cuts` or `parts - 1`)
const woodCutCount = computed(() => {
  if (props.diagram.cuts) return props.diagram.cuts
  return Math.max(1, (props.diagram.parts || 5) - 1)
})

// Normalized balance scales (supports legacy single scale & custom scales array)
const normalizedScales = computed(() => {
  if (props.diagram.scales && Array.isArray(props.diagram.scales)) {
    return props.diagram.scales
  }
  if (props.diagram.left && props.diagram.right) {
    return [{ left: props.diagram.left, right: props.diagram.right }]
  }
  const weight = props.diagram.weight || 2
  const count = props.diagram.count || 3
  const right = Array.from({ length: count }, () => ({ icon: '⚖️', label: `${weight}kg` }))
  return [{
    left: [{ icon: '🍉', label: 'Dưa hấu' }],
    right
  }]
})

// Normalized animal groups for animals_legs
const animalGroups = computed(() => {
  if (props.diagram.groups && Array.isArray(props.diagram.groups)) {
    return props.diagram.groups
  }
  const chickens = props.diagram.chickens ?? 3
  const dogs = props.diagram.dogs ?? 2
  return [
    { icon: '🐔', count: chickens, label: `${chickens} con gà` },
    { icon: '🐶', count: dogs, label: `${dogs} con chó` }
  ]
})

// Normalized fruit equations
const normalizedFruitEquations = computed(() => {
  if (props.diagram.equations && Array.isArray(props.diagram.equations)) {
    return props.diagram.equations
  }
  return [
    { lhs: ['🍎', '🍎'], rhs: props.diagram.sumApples || 12 },
    { lhs: ['🍎', '🍌'], rhs: props.diagram.sumMixed || 11 }
  ]
})

// Calculates points along base for apex_triangle
const internalLines = computed(() => {
  if (props.diagram.type !== 'apex_triangle') return []
  const count = props.diagram.baseSegments || 3
  const startX = 40
  const endX = 320
  const step = (endX - startX) / count

  const lines = []
  const pointLabels = ['D', 'E', 'F', 'G', 'H']
  for (let i = 1; i < count; i++) {
    lines.push({
      x: Math.round(startX + i * step),
      label: pointLabels[i - 1] || `P${i}`
    })
  }
  return lines
})

// Number line points for number_line_jumps
const numberLinePoints = computed(() => {
  if (props.diagram.type !== 'number_line_jumps') return []
  const values = props.diagram.values || []
  const hideIdx = props.diagram.hideIdx ?? -1
  const padX = 50
  const width = 640
  const count = Math.max(2, values.length)
  const spacing = (width - padX * 2) / (count - 1)

  return values.map((val, idx) => {
    const x = Math.round(padX + idx * spacing)
    const nextX = Math.round(padX + (idx + 1) * spacing)
    return {
      idx,
      val,
      x,
      nextX,
      midX: Math.round((x + nextX) / 2),
      hasJump: idx < count - 1,
      isHidden: idx === hideIdx
    }
  })
})

// 3D isometric stacked cubes SVG for cubes_3d_hidden
const cubes3DSvg = computed(() => {
  if (props.diagram.type !== 'cubes_3d_hidden') return ''
  return renderCubes3DHiddenSVG(props.diagram.columns || [])
})
</script>
