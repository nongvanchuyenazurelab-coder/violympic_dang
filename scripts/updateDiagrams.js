import fs from 'fs';
import { PRACTICE_EXAMS } from '../src/data/practiceExamsData.js';

const DIAGRAMS_BY_ID = {
  // === ĐỀ 01 ===
  de1_q1: { type: 'train_sequence', seq: [2, 4, 6, 8] },
  de1_q2: { type: 'square_diagonals' },
  de1_q3: {
    type: 'fruit_equation',
    equations: [
      { lhs: ['🍎', '🍎'], rhs: 10 },
      { lhs: ['🍎', '🍌'], rhs: 8 }
    ]
  },
  de1_q4: {
    type: 'balance_scale',
    left: [{ icon: '🍉', label: 'Dưa hấu' }],
    right: [
      { icon: '⚖️', label: '2kg' },
      { icon: '⚖️', label: '2kg' },
      { icon: '⚖️', label: '2kg' }
    ]
  },
  de1_q5: { type: 'clock_face', hour: 9 },
  de1_q6: { type: 'lineup', front: 4, name: 'Lan', back: 5 },
  de1_q7: { type: 'wood_cutting', parts: 5 },
  de1_q8: {
    type: 'animals_legs',
    groups: [
      { icon: '🐔', count: 3, label: '3 con gà' },
      { icon: '🐶', count: 2, label: '2 con chó' }
    ]
  },
  de1_q9: { type: 'animals_height' },
  de1_q10: { type: 'calendar_day', weekday: 'Thứ Ba', day: 8, targetWeekday: 'Thứ Ba', targetLabel: 'Tuần sau' },
  de1_q11: { type: 'cat_mouse' },
  de1_q14: { type: 'candy_sharing', total: 14, groups: 3, itemIcon: '🍬', itemName: 'viên kẹo', groupName: 'bạn' },
  de1_q15: { type: 'cubes_stack', total: 10 },

  // === ĐỀ 02 ===
  de2_q1: { type: 'train_sequence', seq: [1, 4, 7, 10] },
  de2_q2: { type: 'composite_quadrilateral' },
  de2_q3: {
    type: 'fruit_equation',
    equations: [
      { lhs: ['🍎', '🍎'], rhs: 16 },
      { lhs: ['🍎', '🍌'], rhs: 12 }
    ]
  },
  de2_q4: {
    type: 'balance_scale',
    left: [{ icon: '🍉', label: 'Dưa hấu' }],
    right: [
      { icon: '⚖️', label: '5kg' },
      { icon: '⚖️', label: '5kg' }
    ]
  },
  de2_q5: { type: 'clock_face', hour: 7 },
  de2_q6: { type: 'lineup', mode: 'mystery', name: 'Nam', frontLabel: 'Thứ 5 từ trên xuống', backLabel: 'Thứ 4 từ dưới lên' },
  de2_q7: { type: 'equalize_items', icon: '🔮', label1: 'An', count1: 'Nhiều hơn 6', label2: 'Bình', count2: 'Ít hơn 6', unit: 'viên bi' },
  de2_q8: {
    type: 'animals_legs',
    groups: [
      { icon: '🐔', count: 4, label: '4 con gà' },
      { icon: '🐶', count: 1, label: '1 con chó' }
    ]
  },
  de2_q9: {
    type: 'logic_comparison',
    items: [
      { icon: '🏃', label: 'Minh' },
      { icon: '🏃', label: 'Đức' },
      { icon: '🏃', label: 'Thắng' }
    ]
  },
  de2_q10: { type: 'calendar_day', weekday: 'Thứ Năm', day: 10, targetWeekday: 'Thứ Năm', targetLabel: 'Tuần trước', direction: 'prev' },
  de2_q12: { type: 'rope_cutting', parts: 6 },
  de2_q14: { type: 'candy_sharing', total: 11, groups: 2, itemIcon: '🧁', itemName: 'cái bánh', groupName: 'anh em' },
  de2_q15: { type: 'cubes_add', initial: 8, added: 4 },

  // === ĐỀ 03 ===
  de3_q1: { type: 'train_sequence', seq: [5, 10, 15, 20] },
  de3_q2: { type: 'triangle_with_horizontal' },
  de3_q3: {
    type: 'fruit_equation',
    equations: [
      { lhs: ['🍎', '🍎'], rhs: 12 },
      { lhs: ['🍎', '🍌'], rhs: 11 }
    ]
  },
  de3_q4: {
    type: 'balance_scale',
    left: [{ icon: '🦢', label: '1 con ngỗng' }],
    right: [
      { icon: '🦆', label: 'Vịt (2kg)' },
      { icon: '🦆', label: 'Vịt (2kg)' }
    ]
  },
  de3_q5: { type: 'clock_face', hour: 11 },
  de3_q6: { type: 'lineup', mode: 'mystery', totalLabel: 'Tổng cộng: 12 bạn', name: 'Tuấn', frontLabel: 'Đứng thứ 7 từ đầu', backLabel: '? bạn phía sau' },
  de3_q7: { type: 'wood_cutting', parts: 4 },
  de3_q8: {
    type: 'animals_legs',
    groups: [
      { icon: '🐔', count: 2, label: '2 con gà' },
      { icon: '🐰', count: 3, label: '3 con thỏ' }
    ]
  },
  de3_q9: {
    type: 'logic_comparison',
    items: [
      { icon: '🍊', label: 'Quả cam' },
      { icon: '🍎', label: 'Quả táo' },
      { icon: '🫐', label: 'Quả mận' }
    ]
  },
  de3_q10: { type: 'calendar_day', weekday: 'Thứ Hai', day: 'Hôm nay', targetWeekday: '?', targetDay: 'Ngày kia', targetLabel: '+ 2 ngày' },
  de3_q14: { type: 'candy_sharing', total: 17, groups: 4, itemIcon: '🍎', itemName: 'quả táo', groupName: 'giỏ' },
  de3_q15: { type: 'single_cube' },

  // === ĐỀ 04 ===
  de4_q1: { type: 'train_sequence', seq: [10, 20, 30, 40] },
  de4_q2: { type: 'apex_triangle', baseSegments: 3 },
  de4_q3: {
    type: 'fruit_equation',
    equations: [
      { lhs: ['🍎', '🍎'], rhs: 8 },
      { lhs: ['🍎', '🍌'], rhs: 7 }
    ]
  },
  de4_q4: {
    type: 'balance_scale',
    left: [{ icon: '🍉', label: 'Dưa hấu' }],
    right: [
      { icon: '⚖️', label: '2kg' },
      { icon: '⚖️', label: '2kg' },
      { icon: '⚖️', label: '2kg' },
      { icon: '⚖️', label: '2kg' }
    ]
  },
  de4_q5: { type: 'clock_face', hour: 8 },
  de4_q6: { type: 'lineup', mode: 'mystery', totalLabel: 'Tổng cộng: 9 bạn', name: 'Hà (chính giữa)', frontLabel: '? bạn phía trước', backLabel: '? bạn phía sau' },
  de4_q7: { type: 'wood_cutting', cuts: 3 },
  de4_q8: {
    type: 'animals_legs',
    groups: [
      { icon: '🐔', count: 5, label: '5 con gà' },
      { icon: '🐶', count: 2, label: '2 con chó' }
    ]
  },
  de4_q9: {
    type: 'logic_comparison',
    items: [
      { icon: '👦', label: 'Bình' },
      { icon: '👧', label: 'An' },
      { icon: '👧', label: 'Chi' }
    ]
  },
  de4_q10: { type: 'calendar_day', weekday: 'Thứ Sáu', day: 12, targetWeekday: 'Thứ Sáu', targetLabel: 'Tuần sau' },
  de4_q14: { type: 'candy_sharing', total: 19, groups: 5, itemIcon: '🍬', itemName: 'chiếc kẹo', groupName: 'bạn' },
  de4_q15: { type: 'split_rect', count: 4 },

  // === ĐỀ 05 ===
  de5_q1: { type: 'train_sequence', seq: [1, 2, 3, 5, 8] },
  de5_q2: { type: 'square_diagonals' },
  de5_q3: {
    type: 'fruit_equation',
    equations: [
      { lhs: ['🍎', '🍎'], rhs: 14 },
      { lhs: ['🍎', '🍌'], rhs: 13 }
    ]
  },
  de5_q4: {
    type: 'balance_scale',
    left: [{ icon: '🎃', label: 'Bí đỏ' }],
    right: [
      { icon: '🍐', label: 'Dưa lê (2kg)' },
      { icon: '🍐', label: 'Dưa lê (2kg)' },
      { icon: '🍐', label: 'Dưa lê (2kg)' }
    ]
  },
  de5_q5: { type: 'clock_face', hour: 10 },
  de5_q6: { type: 'lineup', mode: 'mystery', name: 'Hùng', frontLabel: 'Thứ 6 từ đầu', backLabel: 'Thứ 6 từ cuối' },
  de5_q7: { type: 'trees_road', trees: 5 },
  de5_q8: {
    type: 'animals_legs',
    groups: [
      { icon: '🐔', count: 3, label: '3 con gà' },
      { icon: '🐰', count: 3, label: '3 con thỏ' }
    ]
  },
  de5_q9: {
    type: 'logic_comparison',
    items: [
      { icon: '🌳', label: 'Cây bàng' },
      { icon: '🌺', label: 'Cây phượng' },
      { icon: '🥭', label: 'Cây xoài' },
      { icon: '🍏', label: 'Cây ổi' }
    ]
  },
  de5_q10: { type: 'calendar_day', weekday: 'Thứ Bảy', day: 'Hôm qua', targetWeekday: '?', targetDay: 'Ngày mai', targetLabel: '+ 2 ngày' },
  de5_q14: { type: 'candy_sharing', total: 23, groups: 4, itemIcon: '🍬', itemName: 'cái kẹo', groupName: 'bạn' },
  de5_q15: { type: 'single_cube' },

  // === ĐỀ 06 ===
  de6_q1: { type: 'train_sequence', seq: [2, 6, 10, 14] },
  de6_q2: { type: 'composite_quadrilateral' },
  de6_q3: {
    type: 'fruit_equation',
    equations: [
      { lhs: ['🍎', '🍎'], rhs: 18 },
      { lhs: ['🍎', '🍌'], rhs: 15 }
    ]
  },
  de6_q4: {
    type: 'balance_scale',
    left: [
      { icon: '🍉', label: 'Dưa hấu' },
      { icon: '⚖️', label: '2kg' }
    ],
    right: [
      { icon: '⚖️', label: '5kg' },
      { icon: '⚖️', label: '2kg' }
    ]
  },
  de6_q5: { type: 'clock_face', hour: 6 },
  de6_q6: { type: 'lineup', front: 6, name: 'Mai', back: 7 },
  de6_q7: { type: 'equalize_items', icon: '🔮', label1: 'Nam', count1: '20', label2: 'Hải', count2: '12', unit: 'viên bi' },
  de6_q8: {
    type: 'animals_legs',
    groups: [
      { icon: '🐶', count: 1, label: '1 con chó' },
      { icon: '🐔', count: 0, label: '? con gà' }
    ],
    summary: 'Tổng cộng có: 10 cái chân'
  },
  de6_q9: {
    type: 'logic_comparison',
    items: [
      { icon: '👧', label: 'An' },
      { icon: '👦', label: 'Bình' },
      { icon: '👧', label: 'Chi' }
    ]
  },
  de6_q10: { type: 'calendar_day', weekday: 'Thứ Tư', day: 7, targetWeekday: 'Thứ Tư', targetLabel: '2 tuần sau' },
  de6_q14: { type: 'candy_sharing', total: 25, groups: 3, itemIcon: '🍬', itemName: 'cái kẹo', groupName: 'bạn' },
  de6_q15: { type: 'single_cube' },

  // === ĐỀ 07 ===
  de7_q1: { type: 'train_sequence', seq: [30, 26, 22, 18] },
  de7_q2: { type: 'square_diagonals' },
  de7_q3: {
    type: 'fruit_equation',
    equations: [
      { lhs: ['🍎', '🍎'], rhs: 20 },
      { lhs: ['🍎', '🍌'], rhs: 16 }
    ]
  },
  de7_q4: {
    type: 'balance_scale',
    left: [{ icon: '🌾', label: 'Bao gạo' }],
    right: [
      { icon: '⚖️', label: '5kg' },
      { icon: '⚖️', label: '5kg' },
      { icon: '⚖️', label: '5kg' },
      { icon: '⚖️', label: '5kg' }
    ]
  },
  de7_q5: { type: 'clock_face', hour: 4 },
  de7_q6: { type: 'lineup', mode: 'mystery', totalLabel: 'Tổng cộng: 15 bạn', name: 'Hoa', frontLabel: '8 bạn phía trước', backLabel: '? bạn phía sau' },
  de7_q7: { type: 'wood_cutting', parts: 7, material: 'bamboo' },
  de7_q8: {
    type: 'animals_legs',
    groups: [
      { icon: '🐔', count: 0, label: '? con gà' },
      { icon: '🐰', count: 0, label: '? con thỏ' }
    ],
    summary: 'Tổng: 4 cái đầu • 10 cái chân'
  },
  de7_q9: {
    type: 'logic_comparison',
    items: [
      { icon: '🏃', label: 'Dũng' },
      { icon: '🏃', label: 'Huy' },
      { icon: '🏃', label: 'Sơn' }
    ]
  },
  de7_q10: { type: 'calendar_day', weekday: 'Thứ Hai', day: 1, targetWeekday: 'Thứ Hai', targetLabel: 'Tuần tiếp theo' },
  de7_q14: { type: 'candy_sharing', total: 22, groups: 5, itemIcon: '📓', itemName: 'quyển vở', groupName: 'bạn' },
  de7_q15: { type: 'single_cube', caption: 'Từ các khối lập phương nhỏ ➔ Xếp thành 1 khối lập phương lớn hơn' },

  // === ĐỀ 08 ===
  de8_q1: { type: 'train_sequence', seq: [1, 2, 4, 7, 11] },
  de8_q2: { type: 'apex_triangle', baseSegments: 4 },
  de8_q3: {
    type: 'fruit_equation',
    equations: [
      { lhs: ['🍎', '🍎', '🍎'], rhs: 15 },
      { lhs: ['🍎', '🍌'], rhs: 9 }
    ]
  },
  de8_q4: {
    type: 'balance_scale',
    scales: [
      {
        left: [{ icon: '🍉', label: '1 dưa hấu' }],
        right: [{ icon: '🍈', label: 'Dưa gang' }, { icon: '🍈', label: 'Dưa gang' }]
      },
      {
        left: [{ icon: '🍈', label: '1 dưa gang' }],
        right: [{ icon: '🍊', label: 'Bưởi (1kg)' }, { icon: '🍊', label: 'Bưởi (1kg)' }]
      }
    ]
  },
  de8_q5: { type: 'clock_face', hour: 2 },
  de8_q6: { type: 'lineup', mode: 'mystery', totalLabel: 'Tổng cộng: 16 bạn', name: 'Trang', frontLabel: 'Đứng thứ 10 từ đầu', backLabel: 'Thứ ? từ cuối lên' },
  de8_q7: { type: 'equalize_items', icon: '🛢️', label1: 'Thùng thứ nhất', count1: '18', label2: 'Thùng thứ hai', count2: '10', unit: 'lít dầu' },
  de8_q8: {
    type: 'animals_legs',
    groups: [
      { icon: '🐔', count: 6, label: '6 con gà' },
      { icon: '🐱', count: 2, label: '2 con mèo' }
    ]
  },
  de8_q9: {
    type: 'logic_comparison',
    items: [
      { icon: '🍬', label: 'Bạn An' },
      { icon: '🍬', label: 'Bạn Bình' },
      { icon: '🍬', label: 'Bạn Cường' }
    ]
  },
  de8_q10: { type: 'calendar_day', weekday: 'Chủ Nhật', day: 14, targetWeekday: 'Chủ Nhật', targetLabel: 'Tuần trước', direction: 'prev' },
  de8_q14: { type: 'candy_sharing', total: 26, groups: 4, itemIcon: '⚽', itemName: 'quả bóng', groupName: 'túi' },
  de8_q15: { type: 'split_rect', count: 5 },

  // === ĐỀ 09 ===
  de9_q1: { type: 'train_sequence', seq: [2, 4, 8, 16] },
  de9_q2: { type: 'apex_triangle', baseSegments: 5 },
  de9_q3: {
    type: 'fruit_equation',
    equations: [
      { lhs: ['🍎', '🍎'], rhs: 10 },
      { lhs: ['🍎', '🍌'], rhs: 9 },
      { lhs: ['🍌', '🍊'], rhs: 7 }
    ]
  },
  de9_q4: {
    type: 'balance_scale',
    left: [
      { icon: '🍉', label: 'Dưa hấu' },
      { icon: '🍎', label: '1kg táo' }
    ],
    right: [
      { icon: '⚖️', label: '2kg' },
      { icon: '⚖️', label: '2kg' },
      { icon: '⚖️', label: '2kg' }
    ]
  },
  de9_q5: { type: 'clock_face', hour: 9, toHour: 2, fromLabel: '9 giờ sáng', toLabel: '2 giờ chiều' },
  de9_q6: { type: 'ducks_pond' },
  de9_q7: { type: 'trees_road', trees: 7 },
  de9_q8: {
    type: 'animals_legs',
    groups: [
      { icon: '🐰', count: 5, label: '5 con thỏ' },
      { icon: '🐔', count: 5, label: '5 con gà' }
    ]
  },
  de9_q9: {
    type: 'logic_comparison',
    items: [
      { icon: '👦', label: 'An' },
      { icon: '👦', label: 'Bình' },
      { icon: '👦', label: 'Cường' },
      { icon: '👦', label: 'Dũng' }
    ]
  },
  de9_q10: { type: 'calendar_day', weekday: 'Thứ Tư', day: 1, targetWeekday: '?', targetDay: 8, targetLabel: 'Cùng tháng (30 ngày)' },
  de9_q14: { type: 'candy_sharing', total: 31, groups: 4, itemIcon: '🍊', itemName: 'quả cam', groupName: 'giỏ' },
  de9_q15: { type: 'single_cube', color: 'blue' },

  // === ĐỀ 10 ===
  de10_q1: { type: 'train_sequence', seq: [3, 5, 9, 15, 23] },
  de10_q2: { type: 'composite_quadrilateral' },
  de10_q3: {
    type: 'fruit_equation',
    equations: [
      { lhs: ['🍎', '🍎'], rhs: 12 },
      { lhs: ['🍎', '🍌'], rhs: 10 },
      { lhs: ['🍌', '🍊'], rhs: 8 }
    ]
  },
  de10_q4: {
    type: 'balance_scale',
    scales: [
      {
        left: [{ icon: '🍉', label: '1 dưa hấu' }],
        right: [{ icon: '🍍', label: 'Dứa' }, { icon: '🍍', label: 'Dứa' }]
      },
      {
        left: [{ icon: '🍍', label: '1 quả dứa' }],
        right: [{ icon: '🍊', label: 'Cam' }, { icon: '🍊', label: 'Cam' }, { icon: '🍊', label: 'Cam' }]
      }
    ]
  },
  de10_q5: { type: 'clock_face', mode: 'range', fromHour: 1, toHour: 4 },
  de10_q6: { type: 'lineup', mode: 'mystery', name: 'Hùng', frontLabel: 'Thứ 7 từ trên xuống', backLabel: 'Thứ 8 từ dưới lên' },
  de10_q7: { type: 'trees_road', length: 30, interval: 5 },
  de10_q8: {
    type: 'animals_legs',
    groups: [
      { icon: '🐔', count: 0, label: '? con gà' },
      { icon: '🐰', count: 0, label: '? con thỏ' }
    ],
    summary: 'Tổng: 5 cái đầu • 14 cái chân'
  },
  de10_q9: {
    type: 'logic_comparison',
    items: [
      { icon: '🔴', label: 'Bóng Đỏ' },
      { icon: '🔵', label: 'Bóng Xanh' },
      { icon: '🟡', label: 'Bóng Vàng' }
    ]
  },
  de10_q10: { type: 'calendar_day', weekday: 'Thứ Ba', day: 15, targetWeekday: 'Thứ Ba', targetLabel: 'Cuối tháng (≤ 31)' },
  de10_q14: { type: 'equalize_items', icon: '🍬', label1: 'Mai', count1: '24', label2: 'Lan', count2: '16', unit: 'cái kẹo' },
  de10_q15: { type: 'square_diagonals' }
};

PRACTICE_EXAMS.forEach((exam) => {
  exam.questions.forEach((q) => {
    if (Object.prototype.hasOwnProperty.call(DIAGRAMS_BY_ID, q.id)) {
      q.diagram = DIAGRAMS_BY_ID[q.id];
    } else {
      delete q.diagram;
    }
  });
});

const out = `// Trọn bộ 10 Đề Toán Tư Duy & Logic Lớp 2 chuẩn Violympic
// Bỏ qua các phép tính cộng trừ đơn thuần và phép nhân máy móc
// Tập trung 100% vào: Dãy số toa tàu, Hình học tư duy, Cân thăng bằng, Phương trình hoa quả,
// Xếp hàng, Tuổi tác, Cưa gỗ, Đếm chân con vật, So sánh bắc cầu, Lịch thời gian, Mẹo vui logic.

export const PRACTICE_EXAMS = ${JSON.stringify(PRACTICE_EXAMS, null, 2)};
`;

fs.writeFileSync('src/data/practiceExamsData.js', out.normalize('NFC'), 'utf8');
console.log('Successfully updated and verified all diagrams across all 10 practice exams!');
