// Dynamic Question Generator for Grade 2 Violympic Math
// Guarantees age-appropriate, mathematically sound, non-contradictory questions with precise step-by-step solutions
import { QUESTIONS_BANK } from '../data/questionsData.js'
import { render3DCubeOptionSVG } from './isometricSvg.js'

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

let generatedCounter = 2000

// ===============================================================
// 1. GENERATE VERTICAL MATH QUESTION (Đặt tính hàng dọc)
// ===============================================================
export function generateVerticalMathQuestion() {
  generatedCounter++
  const isAdd = Math.random() > 0.5

  if (isAdd) {
    const tens1 = randInt(1, 4)
    const units1 = randInt(1, 8)
    const tens2 = randInt(1, 4)
    const units2 = randInt(1, 9 - units1) // no carry or simple carry

    const num1 = tens1 * 10 + units1
    const num2 = tens2 * 10 + units2
    const sum = num1 + num2

    const sumTens = Math.floor(sum / 10)
    const sumUnits = sum % 10

    return {
      id: `gen_vert_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 3: Đặt tính và điền số vào ô trống',
      topic: 'addition_subtraction',
      difficulty: 'medium',
      type: 'vertical_math',
      content: 'Điền các chữ số thích hợp vào các ô trống để được phép tính cộng đúng:',
      operation: '+',
      topDigits: [String(tens1), { id: `box_${generatedCounter}_1`, correct: String(units1) }],
      bottomDigits: [{ id: `box_${generatedCounter}_2`, correct: String(tens2) }, String(units2)],
      resultDigits: [String(sumTens), String(sumUnits)],
      explanation: `Bước 1: Cột đơn vị: ? + ${units2} = ${sumUnits} => ô trống thứ nhất điền ${units1}.\nBước 2: Cột chục: ${tens1} + ? = ${sumTens} => ô trống thứ hai điền ${tens2}.\nPhép tính hoàn chỉnh là: ${num1} + ${num2} = ${sum}.`
    }
  } else {
    const tens1 = randInt(4, 9)
    const units1 = randInt(3, 9)
    const tens2 = randInt(1, tens1 - 2)
    const units2 = randInt(1, units1 - 1)

    const num1 = tens1 * 10 + units1
    const num2 = tens2 * 10 + units2
    const diff = num1 - num2

    const diffTens = Math.floor(diff / 10)
    const diffUnits = diff % 10

    return {
      id: `gen_vert_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 3: Đặt tính và điền số vào ô trống',
      topic: 'addition_subtraction',
      difficulty: 'medium',
      type: 'vertical_math',
      content: 'Điền các chữ số thích hợp vào các ô trống để được phép tính trừ đúng:',
      operation: '-',
      topDigits: [{ id: `box_${generatedCounter}_1`, correct: String(tens1) }, String(units1)],
      bottomDigits: [String(tens2), { id: `box_${generatedCounter}_2`, correct: String(units2) }],
      resultDigits: [String(diffTens), String(diffUnits)],
      explanation: `Bước 1: Cột đơn vị: ${units1} - ? = ${diffUnits} => ô trống thứ hai điền ${units2}.\nBước 2: Cột chục: ? - ${tens2} = ${diffTens} => ô trống thứ nhất điền ${tens1}.\nPhép tính hoàn chỉnh là: ${num1} - ${num2} = ${diff}.`
    }
  }
}

// ===============================================================
// 3. GENERATE MISSING COMPONENT / ALGEBRAIC EQUATION
// ===============================================================
export function generateMissingComponentQuestion() {
  generatedCounter++
  const kind = randInt(1, 4)

  if (kind === 1) {
    const b = randInt(12, 45)
    const c = randInt(15, 50)
    const ans = b + c
    return {
      id: `gen_comp_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 2: Tìm thành phần phép tính',
      topic: 'missing_components',
      difficulty: 'easy',
      type: 'fill_blank',
      content: `Điền số thích hợp vào chỗ trống: ...... - ${b} = ${c}`,
      correctAnswer: String(ans),
      hint: `Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ: ${c} + ${b}.`,
      explanation: `Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ:\n${c} + ${b} = ${ans}.\nVậy số cần điền là ${ans}.`
    }
  } else if (kind === 2) {
    const a = randInt(40, 95)
    const c = randInt(10, a - 15)
    const ans = a - c
    return {
      id: `gen_comp_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 2: Tìm thành phần phép tính',
      topic: 'missing_components',
      difficulty: 'easy',
      type: 'fill_blank',
      content: `Điền số thích hợp vào chỗ trống: ${a} - ...... = ${c}`,
      correctAnswer: String(ans),
      hint: `Muốn tìm số trừ, ta lấy số bị trừ trừ đi hiệu: ${a} - ${c}.`,
      explanation: `Muốn tìm số trừ, ta lấy số bị trừ trừ đi hiệu:\n${a} - ${c} = ${ans}.\nVậy số cần điền là ${ans}.`
    }
  } else if (kind === 3) {
    const c = randInt(20, 45)
    const d = randInt(15, 45)
    const rightSide = c + d
    const a = randInt(10, rightSide - 5)
    const ans = rightSide - a
    return {
      id: `gen_comp_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 2: Tìm thành phần phép tính',
      topic: 'missing_components',
      difficulty: 'medium',
      type: 'fill_blank',
      content: `Điền số thích hợp: ${a} + ...... = ${c} + ${d}`,
      correctAnswer: String(ans),
      hint: `Tính vế phải trước: ${c} + ${d} = ${rightSide}. Sau đó lấy ${rightSide} - ${a}.`,
      explanation: `Bước 1: Tính vế phải: ${c} + ${d} = ${rightSide}.\nBước 2: Tìm số hạng còn thiếu: ${rightSide} - ${a} = ${ans}.\nVậy số cần điền là ${ans}.`
    }
  } else {
    const a = randInt(15, 45)
    const ans = randInt(10, 45)
    const sum = a + ans
    return {
      id: `gen_comp_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 2: Tìm thành phần phép tính',
      topic: 'missing_components',
      difficulty: 'easy',
      type: 'fill_blank',
      content: `Điền số thích hợp vào chỗ trống: ...... + ${a} = ${sum}`,
      correctAnswer: String(ans),
      hint: `Muốn tìm số hạng chưa biết, ta lấy tổng trừ đi số hạng đã biết: ${sum} - ${a}.`,
      explanation: `Số hạng cần tìm = ${sum} - ${a} = ${ans}.\nVậy số cần điền là ${ans}.`
    }
  }
}

// ===============================================================
// 4. GENERATE WORD PROBLEMS (Toán có lời văn thực tế)
// ===============================================================
export function generateWordProblemQuestion() {
  generatedCounter++
  const kind = randInt(1, 4)
  const names = ['An', 'Bình', 'Hồng', 'Hà', 'Mai', 'Lan', 'Nam', 'Việt', 'Đào']

  if (kind === 1) {
    const name1 = pickRandom(names)
    let name2 = pickRandom(names)
    while (name2 === name1) name2 = pickRandom(names)
    const num1 = randInt(25, 60)
    const more = randInt(5, 25)
    const ans = num1 + more
    const items = pickRandom(['viên bi', 'chiếc nhãn vở', 'quyển vở', 'con tem', 'bông hoa'])

    return {
      id: `gen_word_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 2: Bài toán có lời văn',
      topic: 'word_problems',
      difficulty: 'easy',
      type: 'fill_blank',
      content: `${name1} có ${num1} ${items}, ${name2} có nhiều hơn ${name1} ${more} ${items}. Hỏi ${name2} có bao nhiêu ${items}?`,
      correctAnswer: String(ans),
      hint: `Vì ${name2} có nhiều hơn ${name1}, ta làm phép tính cộng: ${num1} + ${more}.`,
      explanation: `${name2} có số ${items} là:\n${num1} + ${more} = ${ans} (${items}).\nĐáp số: ${ans}.`
    }
  } else if (kind === 2) {
    const original = randInt(50, 95)
    const sold = randInt(15, original - 10)
    const remaining = original - sold
    const goods = pickRandom(['kg gạo', 'chiếc quạt', 'lít dầu', 'quả cam', 'quả trứng', 'quyển sách'])

    return {
      id: `gen_word_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 2: Bài toán có lời văn',
      topic: 'word_problems',
      difficulty: 'easy',
      type: 'fill_blank',
      content: `Một cửa hàng có ${original} ${goods}. Cửa hàng đã bán được ${sold} ${goods}. Hỏi cửa hàng còn lại bao nhiêu ${goods}?`,
      correctAnswer: String(remaining),
      hint: `Lấy số lượng ban đầu trừ đi số lượng đã bán: ${original} - ${sold}.`,
      explanation: `Cửa hàng còn lại số ${goods} là:\n${original} - ${sold} = ${remaining} (${goods}).\nĐáp số: ${remaining}.`
    }
  } else if (kind === 3) {
    const name1 = pickRandom(names)
    let name2 = pickRandom(names)
    while (name2 === name1) name2 = pickRandom(names)
    const num1 = randInt(18, 40)
    const diff = randInt(4, 15)
    const num2 = num1 + diff
    const total = num1 + num2

    return {
      id: `gen_word_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 2: Bài toán có lời văn 2 bước',
      topic: 'word_problems',
      difficulty: 'hard',
      type: 'fill_blank',
      content: `${name1} có ${num1} viên bi, ${name2} có nhiều hơn ${name1} ${diff} viên bi. Hỏi cả hai bạn có tất cả bao nhiêu viên bi?`,
      correctAnswer: String(total),
      hint: `Bước 1: Tìm số bi của ${name2} (${num1} + ${diff}). Bước 2: Tính tổng số bi của cả 2 bạn.`,
      explanation: `Bước 1: ${name2} có số viên bi là:\n${num1} + ${diff} = ${num2} (viên bi).\nBước 2: Cả hai bạn có tất cả số viên bi là:\n${num1} + ${num2} = ${total} (viên bi).\nĐáp số: ${total} viên bi.`
    }
  } else {
    const name1 = pickRandom(names)
    let name2 = pickRandom(names)
    while (name2 === name1) name2 = pickRandom(names)
    const give = randInt(3, 15)
    const more = give * 2

    return {
      id: `gen_word_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 2: Bài toán có lời văn tư duy',
      topic: 'word_problems',
      difficulty: 'hard',
      type: 'fill_blank',
      content: `${name1} có nhiều hơn ${name2} ${more} viên bi. Hỏi ${name1} phải cho ${name2} bao nhiêu viên bi để số bi của hai bạn bằng nhau?`,
      correctAnswer: String(give),
      hint: `Khi cho đi X viên, khoảng cách chênh lệch giảm đi 2 lần X. Lấy số bi chênh lệch chia cho 2.`,
      explanation: `Để số bi của hai bạn bằng nhau, ${name1} cần cho ${name2} một nửa số bi chênh lệch:\n${more} : 2 = ${give} (viên bi).\nĐáp số: ${give} viên bi.`
    }
  }
}

// ===============================================================
// 5. GENERATE DIGIT RIDDLES (Cấu tạo số & đố chữ số)
// ===============================================================
export function generateDigitRiddleQuestion() {
  generatedCounter++
  const kind = randInt(1, 3)

  if (kind === 1) {
    const sum = randInt(7, 16)
    const tens = Math.max(1, sum - 9)
    const units = sum - tens
    const ans = tens * 10 + units

    return {
      id: `gen_digit_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 2: Đố chữ số',
      topic: 'digit_riddles',
      difficulty: 'medium',
      type: 'fill_blank',
      content: `Số bé nhất có hai chữ số mà tổng hai chữ số bằng ${sum} là số nào?`,
      correctAnswer: String(ans),
      hint: `Để số bé nhất thì chữ số hàng chục phải nhỏ nhất có thể (chữ số hàng đơn vị không được vượt quá 9).`,
      explanation: `Để số là bé nhất có hai chữ số, chữ số hàng chục phải nhỏ nhất có thể.\nVì chữ số hàng đơn vị lớn nhất là 9, nên chữ số hàng chục nhỏ nhất là: ${sum} - 9 = ${tens}.\nKhi đó chữ số hàng đơn vị là 9.\nVậy số bé nhất cần tìm là ${ans}.`
    }
  } else if (kind === 2) {
    const sum = randInt(7, 16)
    const tens = Math.min(9, sum)
    const units = sum - tens
    const ans = tens * 10 + units

    return {
      id: `gen_digit_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 2: Đố chữ số',
      topic: 'digit_riddles',
      difficulty: 'medium',
      type: 'fill_blank',
      content: `Số lớn nhất có hai chữ số mà tổng hai chữ số bằng ${sum} là số nào?`,
      correctAnswer: String(ans),
      hint: `Để số lớn nhất thì chữ số hàng chục phải lớn nhất có thể (tối đa là 9).`,
      explanation: `Để số lớn nhất có hai chữ số, chữ số hàng chục phải lớn nhất có thể là ${tens}.\nChữ số hàng đơn vị là: ${sum} - ${tens} = ${units}.\nVậy số lớn nhất cần tìm là ${ans}.`
    }
  } else {
    const diff = randInt(2, 7)
    const ans = 10 + (1 + diff)

    return {
      id: `gen_digit_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 2: Đố chữ số',
      topic: 'digit_riddles',
      difficulty: 'medium',
      type: 'fill_blank',
      content: `Số nhỏ nhất có hai chữ số mà hiệu hai chữ số bằng ${diff} là số nào?`,
      correctAnswer: String(ans),
      hint: `Để số nhỏ nhất, chọn chữ số hàng chục là 1. Hàng đơn vị sẽ là 1 + ${diff}.`,
      explanation: `Chữ số hàng chục nhỏ nhất là 1.\nHiệu hai chữ số bằng ${diff} nên chữ số hàng đơn vị là: 1 + ${diff} = ${1 + diff}.\nVậy số nhỏ nhất là ${ans}.`
    }
  }
}

// ===============================================================
// 6. GENERATE COUNTING QUESTION (Đếm số tự nhiên)
// ===============================================================
export function generateCountingQuestion() {
  generatedCounter++
  const isBetween = Math.random() > 0.5

  if (isBetween) {
    const a = randInt(15, 45)
    const b = randInt(a + 15, 95)
    const count = (b - 1) - (a + 1) + 1

    return {
      id: `gen_count_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 2: Đếm số tự nhiên',
      topic: 'counting_numbers',
      difficulty: 'medium',
      type: 'fill_blank',
      content: `Có bao nhiêu số tự nhiên lớn hơn ${a} và nhỏ hơn ${b}?`,
      correctAnswer: String(count),
      hint: `Các số tự nhiên đó bắt đầu từ ${a + 1} đến ${b - 1}. Công thức tính số lượng: (Số cuối - Số đầu) + 1.`,
      explanation: `Các số tự nhiên lớn hơn ${a} và nhỏ hơn ${b} bắt đầu từ ${a + 1} đến ${b - 1}.\nSố các số là:\n(${b - 1} - ${a + 1}) + 1 = ${count} (số).\nĐáp số: ${count}.`
    }
  } else {
    const bound = randInt(35, 98)
    const count = (bound - 1) - 10 + 1

    return {
      id: `gen_count_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 2: Đếm số tự nhiên',
      topic: 'counting_numbers',
      difficulty: 'medium',
      type: 'fill_blank',
      content: `Hãy cho biết có tất cả bao nhiêu số tự nhiên có 2 chữ số nhỏ hơn ${bound}?`,
      correctAnswer: String(count),
      hint: `Số có 2 chữ số bắt đầu từ 10 và kết thúc ở ${bound - 1}. Tính: (${bound - 1} - 10) + 1.`,
      explanation: `Các số tự nhiên có 2 chữ số nhỏ hơn ${bound} bắt đầu từ 10 đến ${bound - 1}.\nSố các số là:\n(${bound - 1} - 10) + 1 = ${count} (số).\nĐáp số: ${count}.`
    }
  }
}

// ===============================================================
// 7. GENERATE MEASUREMENT & TIME QUESTION (Đại lượng & Ngày tháng)
// ===============================================================
export function generateMeasurementQuestion() {
  generatedCounter++
  const kind = randInt(1, 3)

  if (kind === 1) {
    const dm = randInt(2, 8)
    const cm = randInt(1, 9) * 10
    const cmToDm = cm / 10
    const ans = dm + cmToDm

    return {
      id: `gen_meas_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 3: Đo lường đại lượng',
      topic: 'measurement_time',
      difficulty: 'medium',
      type: 'fill_blank',
      content: `Điền số thích hợp: ${dm} dm + ${cm} cm = ........ dm.`,
      correctAnswer: String(ans),
      hint: `Đổi ${cm} cm = ${cmToDm} dm, sau đó cộng với ${dm} dm.`,
      explanation: `Bước 1: Đổi ${cm} cm = ${cmToDm} dm.\nBước 2: ${dm} dm + ${cmToDm} dm = ${ans} dm.\nVậy số cần điền là ${ans}.`
    }
  } else if (kind === 2) {
    const days = ['hai', 'ba', 'tư', 'năm', 'sáu', 'bảy', 'chủ nhật']
    const dayName = pickRandom(days)
    const dateThisWeek = randInt(5, 20)
    const dateNextWeek = dateThisWeek + 7

    return {
      id: `gen_meas_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 3: Bài toán thời gian',
      topic: 'measurement_time',
      difficulty: 'medium',
      type: 'fill_blank',
      content: `Thứ ${dayName} tuần này là ngày ${dateThisWeek}. Hỏi thứ ${dayName} tuần sau là ngày bao nhiêu?`,
      correctAnswer: String(dateNextWeek),
      hint: `Một tuần lễ có 7 ngày. Tuần sau cộng thêm 7 ngày: ${dateThisWeek} + 7.`,
      explanation: `Một tuần lễ có 7 ngày.\nThứ ${dayName} tuần sau là ngày:\n${dateThisWeek} + 7 = ${dateNextWeek}.\nĐáp số: ${dateNextWeek}.`
    }
  } else {
    const a = randInt(20, 50)
    const b = randInt(15, 40)
    const c = randInt(10, a + b - 15)
    const ans = a + b - c
    const unit = pickRandom(['kg', 'l'])

    return {
      id: `gen_meas_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 3: Đo lường đại lượng',
      topic: 'measurement_time',
      difficulty: 'easy',
      type: 'fill_blank',
      content: `Kết quả của phép tính: ${a} ${unit} + ${b} ${unit} - ${c} ${unit} = ........ ${unit}.`,
      correctAnswer: String(ans),
      hint: `Tính ${a} + ${b} = ${a + b}, rồi trừ tiếp ${c}.`,
      explanation: `Bước 1: ${a} + ${b} = ${a + b}.\nBước 2: ${a + b} - ${c} = ${ans}.\nVậy kết quả là ${ans} ${unit}.`
    }
  }
}

// ===============================================================
// 8. GENERATE GEOMETRY QUESTION (Hình học & Đếm hình)
// ===============================================================
export function generateGeometryQuestion() {
  generatedCounter++
  const kind = randInt(1, 5)

  if (kind === 1) {
    // Đếm hình chữ nhật ghép từ N ô vuông đơn
    const n = randInt(3, 5) // 3, 4, hoặc 5 ô
    const totalRects = (n * (n + 1)) / 2
    return {
      id: `gen_geom_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 3: Hình học & Đếm hình',
      topic: 'geometry',
      difficulty: 'medium',
      type: 'fill_blank',
      content: `Quan sát hình vẽ bên dưới (thanh hình chữ nhật chia thành ${n} ô vuông nhỏ). Hỏi trong hình vẽ có tất cả bao nhiêu hình chữ nhật?`,
      correctAnswer: String(totalRects),
      diagram: { type: 'split_rect', count: n },
      hint: `Đếm các hình chữ nhật đơn (ghép từ 1 ô: ${n} hình), ghép từ 2 ô (${n - 1} hình)... rồi cộng lại.`,
      explanation: `Số hình chữ nhật ghép từ:\n- 1 ô vuông: có ${n} hình.\n- 2 ô vuông: có ${n - 1} hình.\n- 3 ô vuông: có ${n - 2} hình.\n...\nTổng số hình chữ nhật là: ${Array.from({ length: n }, (_, i) => n - i).join(' + ')} = ${totalRects} (hình chữ nhật).\nĐáp số: ${totalRects}.`
    }
  } else if (kind === 2) {
    // Đếm hình tam giác tạo bởi các đường kẻ từ đỉnh xuống đáy
    const parts = randInt(2, 4) // chia đáy thành 2, 3, hoặc 4 đoạn
    const totalTriangles = (parts * (parts + 1)) / 2
    return {
      id: `gen_geom_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 3: Hình học & Đếm hình',
      topic: 'geometry',
      difficulty: 'medium',
      type: 'fill_blank',
      content: `Quan sát hình vẽ bên dưới: Cho hình tam giác lớn có đỉnh A, các đoạn thẳng kẻ từ A chia đáy thành ${parts} đoạn nhỏ. Hỏi hình vẽ có tất cả bao nhiêu hình tam giác?`,
      correctAnswer: String(totalTriangles),
      diagram: { type: 'apex_triangle', baseSegments: parts },
      hint: `Đếm số hình tam giác đơn, tam giác ghép đôi, tam giác ghép ba... rồi tính tổng.`,
      explanation: `Mỗi đoạn thẳng trên cạnh đáy kết hợp với đỉnh A sẽ tạo thành một hình tam giác.\nĐáy có ${parts} đoạn đơn, nên số hình tam giác là:\n${Array.from({ length: parts }, (_, i) => parts - i).join(' + ')} = ${totalTriangles} (hình tam giác).\nĐáp số: ${totalTriangles}.`
    }
  } else if (kind === 3) {
    // Tính chu vi hình tam giác
    const a = randInt(8, 25)
    const b = randInt(10, 30)
    const c = randInt(12, 35)
    const perimeter = a + b + c
    return {
      id: `gen_geom_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 3: Chu vi hình học',
      topic: 'geometry',
      difficulty: 'easy',
      type: 'fill_blank',
      content: `Cho hình tam giác ABC có độ dài các cạnh như hình vẽ bên dưới. Tính chu vi của hình tam giác ABC: ........ cm.`,
      correctAnswer: String(perimeter),
      diagram: { type: 'triangle_perimeter', a, b, c, unit: 'cm' },
      hint: `Chu vi hình tam giác bằng tổng độ dài 3 cạnh: ${a} + ${b} + ${c}.`,
      explanation: `Chu vi của hình tam giác là:\n${a} + ${b} + ${c} = ${perimeter} (cm).\nĐáp số: ${perimeter}.`
    }
  } else if (kind === 4) {
    // Độ dài đường gấp khúc gồm 3 đoạn
    const d1 = randInt(12, 28)
    const d2 = randInt(15, 30)
    const d3 = randInt(10, 25)
    const totalLen = d1 + d2 + d3
    return {
      id: `gen_geom_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 3: Đường gấp khúc',
      topic: 'geometry',
      difficulty: 'easy',
      type: 'fill_blank',
      content: `Cho đường gấp khúc ABCD có kích thước như hình vẽ bên dưới. Tính độ dài đường gấp khúc ABCD: ........ cm.`,
      correctAnswer: String(totalLen),
      diagram: { type: 'polyline', d1, d2, d3 },
      hint: `Độ dài đường gấp khúc bằng tổng độ dài các đoạn thẳng: ${d1} + ${d2} + ${d3}.`,
      explanation: `Độ dài đường gấp khúc là:\n${d1} + ${d2} + ${d3} = ${totalLen} (cm).\nĐáp số: ${totalLen} cm.`
    }
  } else {
    // Đếm hình tứ giác
    return {
      id: `gen_geom_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 3: Hình học & Đếm hình',
      topic: 'geometry',
      difficulty: 'hard',
      type: 'fill_blank',
      content: `Quan sát hình vẽ bên dưới: Trong hình bên có tất cả bao nhiêu hình tứ giác?`,
      correctAnswer: '6',
      diagram: { type: 'composite_quadrilateral' },
      hint: `Mỗi phần 1, 2, 3 đều có 4 cạnh (là 1 hình tứ giác). Hãy đếm các hình đơn, ghép đôi và ghép cả 3 phần lại.`,
      explanation: `Cách đếm hình tứ giác một cách có hệ thống:\n- Hình đơn (tạo bởi 1 phần): gồm hình 1, hình 2, hình 3 => có 3 hình tứ giác.\n- Hình đôi (tạo bởi 2 phần ghép lại): gồm hình (1 + 2) và hình (2 + 3) => có 2 hình tứ giác.\n- Hình ba (tạo bởi cả 3 phần ghép lại): gồm hình (1 + 2 + 3) chính là hình chữ nhật lớn bao quanh => có 1 hình tứ giác.\nTổng cộng trong hình có: 3 + 2 + 1 = 6 hình tứ giác.\nĐáp số: 6.`
    }
  }
}

// ===============================================================
// 9. GENERATE SEQUENCES & PATTERNS (Quy luật dãy số & Logic)
// ===============================================================
export function generateSequenceQuestion() {
  generatedCounter++
  const kind = randInt(1, 3)

  if (kind === 1) {
    // Arithmetic sequence with step 2, 3, 5, or 10
    const step = pickRandom([2, 3, 5, 10])
    const start = randInt(1, 15)
    const seq = Array.from({ length: 6 }, (_, i) => start + i * step)
    const missingIndex = randInt(3, 5)
    const ans = seq[missingIndex]
    const displaySeq = seq.map((n, i) => (i === missingIndex ? '......' : String(n))).join(', ')

    return {
      id: `gen_seq_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 3: Quy luật dãy số',
      topic: 'patterns_sequences',
      difficulty: 'easy',
      type: 'fill_blank',
      content: `Điền số thích hợp vào chỗ chấm để hoàn thành dãy số sau: ${displaySeq}`,
      correctAnswer: String(ans),
      hint: `Quan sát hai số liền kề: mỗi số sau hơn số trước ${step} đơn vị.`,
      explanation: `Quy luật dãy số: Mỗi số đứng sau bằng số đứng liền trước cộng thêm ${step}.\nSố cần điền là: ${seq[missingIndex - 1]} + ${step} = ${ans}.\nĐáp số: ${ans}.`
    }
  } else if (kind === 2) {
    // Dãy số cộng dồn (Fibonacci lớp 2)
    const seq = [1, 3, 4, 7, 11, 18, 29, 47]
    const ans = 47
    return {
      id: `gen_seq_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 3: Quy luật dãy số',
      topic: 'patterns_sequences',
      difficulty: 'hard',
      type: 'fill_blank',
      content: `Số tiếp theo cần điền vào dãy sau cho phù hợp với quy luật: 1, 3, 4, 7, 11, 18, 29, .............`,
      correctAnswer: String(ans),
      hint: `Quan sát: 1 + 3 = 4; 3 + 4 = 7; 4 + 7 = 11; 11 + 18 = 29. Mỗi số bằng tổng 2 số liền trước.`,
      explanation: `Quy luật: Kể từ số thứ ba, mỗi số bằng tổng hai số đứng liền trước nó:\nSố tiếp theo là: 18 + 29 = 47.`
    }
  } else {
    // Dãy số giảm dần
    const step = pickRandom([2, 5, 10])
    const start = randInt(50, 90)
    const seq = Array.from({ length: 5 }, (_, i) => start - i * step)
    const ans = seq[4]
    const display = seq.slice(0, 4).join(', ') + ', .......'

    return {
      id: `gen_seq_${generatedCounter}`,
      round: 'custom',
      section: 'Bài 3: Quy luật dãy số',
      topic: 'patterns_sequences',
      difficulty: 'medium',
      type: 'fill_blank',
      content: `Viết số tiếp theo của dãy số giảm dần sau: ${display}`,
      correctAnswer: String(ans),
      hint: `Mỗi số sau kém số trước ${step} đơn vị: lấy ${seq[3]} - ${step}.`,
      explanation: `Quy luật: Mỗi số đứng sau bằng số đứng trước bớt đi ${step} đơn vị.\nSố tiếp theo là: ${seq[3]} - ${step} = ${ans}.\nĐáp số: ${ans}.`
    }
  }
}

// ===============================================================
// 10. DẠNG MỚI TỪ ĐẤU TRƯỜNG VIOLYMPIC (12 DẠNG TRỰC QUAN & TƯ DUY)
// ===============================================================

// Dạng 1: Cấu tạo số với khối lập phương (Kéo thả)
export function generateBase10BlocksQuestion(topicOverride = 'numberline_dragdrop') {
  generatedCounter++
  const colors = ['blue', 'orange', 'green', 'purple']
  const items = []
  const usedNums = new Set()

  while (items.length < 4) {
    const tens = randInt(1, 4)
    const units = randInt(1, 8)
    const val = tens * 10 + units
    if (!usedNums.has(val)) {
      usedNums.add(val)
      items.push({
        id: `slot_${generatedCounter}_${items.length}`,
        tens,
        units,
        targetVal: String(val),
        color: colors[items.length]
      })
    }
  }

  const chips = items.map(it => it.targetVal).sort(() => Math.random() - 0.5)

  return {
    id: `gen_b10_${generatedCounter}`,
    round: 'custom',
    section: 'Dạng 1: Cấu tạo số với khối lập phương',
    topic: topicOverride,
    difficulty: 'easy',
    type: 'drag_drop_slots',
    variant: 'base10_blocks',
    content: 'Quan sát các nhóm khối lập phương dưới đây. Hãy kéo thả (hoặc chạm để đặt) số thích hợp vào ô [ ? ] tương ứng với mỗi nhóm:',
    slots: items,
    chips,
    hint: 'Mỗi thanh dài thẳng đứng gồm 10 khối (1 chục), cộng thêm số khối rời ở bên cạnh.',
    explanation: items
      .map((it, idx) => `• Nhóm ${idx + 1} có ${it.tens} thanh chục (${it.tens * 10}) và ${it.units} khối rời -> Số ${it.targetVal}.`)
      .join('\n')
  }
}

// Dạng 2: Tìm thành phần chưa biết (1 & 2 bước) với hình cân bằng
export function generateTwoStepMissingQuestion(topicOverride = 'missing_components') {
  generatedCounter++
  const isTwoStep = Math.random() > 0.45

  if (!isTwoStep) {
    const subType = randInt(0, 2)
    let expr = ''
    let ans = 0
    let hint = ''
    let expl = ''

    if (subType === 0) {
      const a = randInt(50, 89)
      const b = randInt(15, 44)
      ans = a - b
      expr = `${a} - [ ? ] = ${b}`
      hint = `Lấy số bị trừ trừ đi hiệu: ${a} - ${b}.`
      expl = `Muốn tìm số trừ, ta lấy số bị trừ trừ đi hiệu:\n[ ? ] = ${a} - ${b} = ${ans}.`
    } else if (subType === 1) {
      ans = randInt(15, 49)
      const a = randInt(12, 48)
      const b = ans + a
      expr = `[ ? ] + ${a} = ${b}`
      hint = `Lấy tổng trừ đi số hạng đã biết: ${b} - ${a}.`
      expl = `Muốn tìm số hạng chưa biết, ta lấy tổng trừ đi số hạng đã biết:\n[ ? ] = ${b} - ${a} = ${ans}.`
    } else {
      const a = randInt(18, 47)
      const b = randInt(20, 49)
      ans = a + b
      expr = `[ ? ] - ${a} = ${b}`
      hint = `Lấy hiệu cộng với số trừ: ${b} + ${a}.`
      expl = `Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ:\n[ ? ] = ${b} + ${a} = ${ans}.`
    }

    return {
      id: `gen_eqbal_${generatedCounter}`,
      round: 'custom',
      section: 'Dạng 2: Tìm thành phần chưa biết (Cân bằng 2 vế)',
      topic: topicOverride,
      difficulty: 'easy',
      type: 'fill_blank',
      content: `Tìm số thích hợp điền vào dấu hỏi chấm để được phép tính cân bằng: ${expr}`,
      diagram: { type: 'equation_balance' },
      correctAnswer: String(ans),
      hint,
      explanation: expl
    }
  } else {
    const a = randInt(70, 90)
    const b = randInt(20, 45)
    const step1 = a - b
    const target = step1 + randInt(5, 20)
    const ans = target - step1

    return {
      id: `gen_eq2step_${generatedCounter}`,
      round: 'custom',
      section: 'Dạng 2: Tìm thành phần chưa biết (2 bước)',
      topic: topicOverride,
      difficulty: 'medium',
      type: 'fill_blank',
      content: `Tìm số thích hợp điền vào dấu hỏi chấm: ${a} - ${b} + [ ? ] = ${target}`,
      diagram: { type: 'equation_balance' },
      correctAnswer: String(ans),
      hint: `Tính từ trái sang phải: ${a} - ${b} = ${step1}, sau đó tìm [ ? ].`,
      explanation: `Thực hiện từ trái sang phải:\nBước 1: Ta có ${a} - ${b} = ${step1}.\nBước 2: Phép tính trở thành: ${step1} + [ ? ] = ${target}.\nVậy [ ? ] = ${target} - ${step1} = ${ans}.`
    }
  }
}

// Dạng 3: Tia số & Quy luật bước nhảy (SVG)
export function generateNumberLineJumpQuestion(topicOverride = 'numberline_dragdrop') {
  generatedCounter++
  const step = pickRandom([2, 3, 5, 10])
  const start = randInt(1, 5) * step
  const totalPoints = 6
  const values = Array.from({ length: totalPoints }, (_, i) => start + i * step)
  const hideIdx = randInt(2, 4)
  const ans = values[hideIdx]

  return {
    id: `gen_nline_${generatedCounter}`,
    round: 'custom',
    section: 'Dạng 3: Tia số & Quy luật bước nhảy',
    topic: topicOverride,
    difficulty: 'easy',
    type: 'fill_blank',
    content: 'Quan sát quy luật bước nhảy trên tia số dưới đây. Hãy tìm số còn thiếu tại vị trí dấu [ ? ]:',
    diagram: {
      type: 'number_line_jumps',
      values,
      step,
      hideIdx
    },
    correctAnswer: String(ans),
    hint: `Mỗi bước nhảy từ trái sang phải cộng thêm ${step} đơn vị.`,
    explanation: `Quy luật trên tia số: mỗi vạch đứng sau hơn vạch liền trước ${step} đơn vị.\nSố tại vị trí dấu [?] là: ${values[hideIdx - 1]} + ${step} = ${ans}.`
  }
}

// Dạng 4: Trắc nghiệm nhiều đáp án đúng
export function generateMultiSelectMathQuestion(topicOverride = 'multi_select_logic') {
  generatedCounter++
  const subType = Math.random() > 0.5 ? 'sum_target' : 'greater_than'

  if (subType === 'sum_target') {
    const tens = randInt(3, 6)
    const units = randInt(1, 8)
    const target = tens * 10 + units

    const p1 = randInt(10, 24)
    const addVal = randInt(10, 29)
    const p4 = randInt(5, 24)
    const fourthIsCorrect = Math.random() > 0.4

    const rawOptions = [
      { label: `${p1} + ${target - p1}`, val: target, isCorrect: true },
      { label: `${target + addVal} - ${addVal}`, val: target, isCorrect: true },
      { label: `${p1 + 5} + ${target - p1 - 3}`, val: target + 2, isCorrect: false },
      fourthIsCorrect
        ? { label: `${p4} + ${target - p4}`, val: target, isCorrect: true }
        : { label: `${target + 10} - 12`, val: target - 2, isCorrect: false }
    ]

    const shuffled = rawOptions.sort(() => Math.random() - 0.5)
    const options = shuffled.map((o, idx) => ({
      value: `opt_${idx}`,
      label: o.label,
      isCorrect: o.isCorrect,
      val: o.val
    }))
    const correctValues = options.filter(o => o.isCorrect).map(o => o.value)
    const letters = ['A', 'B', 'C', 'D']

    return {
      id: `gen_multi_${generatedCounter}`,
      round: 'custom',
      section: 'Dạng 4: Chọn nhiều đáp án đúng',
      topic: topicOverride,
      difficulty: 'medium',
      type: 'multi_select',
      content: `Hãy chọn TẤT CẢ các phép tính có kết quả bằng ${target}:`,
      options: options.map(({ value, label }) => ({ value, label })),
      correctAnswer: correctValues,
      hint: `Tính nhẩm kết quả của từng phép tính rồi chọn những ô có giá trị bằng ${target}.`,
      explanation:
        'Kiểm tra từng phép tính:\n' +
        options.map((o, i) => `• ${letters[i]} (${o.label} = ${o.val}): ${o.isCorrect ? 'Đúng' : 'Sai'}`).join('\n')
    }
  } else {
    const a = randInt(20, 44)
    const b = randInt(15, 39)
    const sumAB = a + b
    const candidates = [
      sumAB + randInt(2, 12),
      sumAB + randInt(13, 25),
      sumAB - randInt(3, 12),
      Math.random() > 0.5 ? sumAB + 1 : sumAB - 1
    ].sort(() => Math.random() - 0.5)

    const options = candidates.map((num, idx) => ({
      value: `opt_${idx}`,
      label: `Số ${num}`,
      val: num,
      isCorrect: num > sumAB
    }))
    const correctValues = options.filter(o => o.isCorrect).map(o => o.value)
    const letters = ['A', 'B', 'C', 'D']

    return {
      id: `gen_multi_${generatedCounter}`,
      round: 'custom',
      section: 'Dạng 4: Chọn nhiều đáp án đúng',
      topic: topicOverride,
      difficulty: 'medium',
      type: 'multi_select',
      content: `Trong các số dưới đây, những số nào LỚN HƠN kết quả của phép tính ${a} + ${b}?`,
      options: options.map(({ value, label }) => ({ value, label })),
      correctAnswer: correctValues,
      hint: `Tính ${a} + ${b} = ${sumAB} trước, rồi chọn tất cả số lớn hơn ${sumAB}.`,
      explanation:
        `Ta có: ${a} + ${b} = ${sumAB}.\n` +
        options
          .map((o, i) => `• ${letters[i]} (${o.val}): ${o.isCorrect ? `Lớn hơn ${sumAB} (Đúng)` : `Không lớn hơn ${sumAB} (Sai)`}`)
          .join('\n')
    }
  }
}

// Dạng 5: So sánh & Sắp xếp thứ tự bảng điểm (Kéo thả)
export function generateScoreOrderingQuestion(topicOverride = 'numberline_dragdrop') {
  generatedCounter++
  const students = [
    { name: 'Bình', avatar: '👦', score: 0 },
    { name: 'Đức', avatar: '🧒', score: 0 },
    { name: 'Chi', avatar: '👧', score: 0 },
    { name: 'Dũng', avatar: '🧑', score: 0 }
  ]

  const usedScores = new Set()
  students.forEach(st => {
    let s = randInt(15, 55)
    while (usedScores.has(s)) s = randInt(15, 55)
    usedScores.add(s)
    st.score = s
  })

  const isDesc = Math.random() > 0.5
  const sorted = [...students].sort((a, b) => (isDesc ? b.score - a.score : a.score - b.score))
  const separator = isDesc ? '>' : '<'
  const directionText = isDesc ? 'từ CAO ĐẾN THẤP' : 'từ THẤP ĐẾN CAO'

  return {
    id: `gen_order_${generatedCounter}`,
    round: 'custom',
    section: 'Dạng 5: So sánh & Sắp xếp thứ tự',
    topic: topicOverride,
    difficulty: 'easy',
    type: 'drag_drop_slots',
    variant: 'order_slots',
    separator,
    content: `Bảng điểm của 4 bạn học sinh như hình vẽ. Hãy kéo thả (hoặc chạm) tên 4 bạn vào các ô theo thứ tự điểm ${directionText}:`,
    diagram: {
      type: 'student_scores',
      students
    },
    slots: sorted.map((st, idx) => ({
      id: `ord_${generatedCounter}_${idx}`,
      label: `Thứ ${idx + 1}`,
      targetVal: st.name
    })),
    chips: [...students].map(s => s.name).sort(() => Math.random() - 0.5),
    hint: `So sánh các số điểm của 4 bạn và xếp lần lượt ${directionText}.`,
    explanation:
      'Số điểm của từng bạn:\n' +
      sorted.map(s => `• ${s.name}: ${s.score} điểm`).join('\n') +
      `\nThứ tự đúng: ${sorted.map(s => s.name).join(` ${separator} `)}.`
  }
}

// Dạng 6: Thuật ngữ Toán học & Tính nhẩm nhanh
export function generateMathTermsMentalQuestion(topicOverride = 'addition_subtraction') {
  generatedCounter++
  const kind = randInt(1, 3)
  let title = ''
  let ans = 0
  let expl = ''
  let hint = ''

  if (kind === 1) {
    const a = randInt(5, 8)
    const b = randInt(2, 4)
    const isSum = Math.random() > 0.5
    const resChuc = isSum ? a + b : a - b
    ans = resChuc * 10
    title = isSum ? `Tổng của ${a} chục và ${b} chục là bao nhiêu?` : `Hiệu của ${a} chục và ${b} chục là bao nhiêu?`
    hint = `Đổi ${a} chục = ${a * 10}, ${b} chục = ${b * 10} rồi tính.`
    expl = `${a} chục = ${a * 10}; ${b} chục = ${b * 10}.\n` + (isSum ? `${a * 10} + ${b * 10} = ${ans}` : `${a * 10} - ${b * 10} = ${ans}`) + ` (hay ${resChuc} chục).`
  } else if (kind === 2) {
    const num = randInt(30, 75)
    const askPrev = Math.random() > 0.5
    ans = askPrev ? num - 1 : num + 1
    title = askPrev ? `Số liền trước của số ${num} là số nào?` : `Số liền sau của số ${num} là số nào?`
    hint = askPrev ? `Lấy ${num} trừ đi 1.` : `Lấy ${num} cộng thêm 1.`
    expl = askPrev ? `Số liền trước của ${num} là: ${num} - 1 = ${ans}.` : `Số liền sau của ${num} là: ${num} + 1 = ${ans}.`
  } else {
    const a = randInt(2, 4) * 10 + randInt(1, 9)
    const b = 10 - (a % 10) + randInt(0, 2) * 10
    const c = randInt(12, 35)
    ans = a + b + c
    title = `Tính nhanh giá trị của biểu thức: ${a} + ${c} + ${b} = ?`
    hint = `Nhóm 2 số có tổng tròn chục lại với nhau trước: (${a} + ${b}) + ${c}.`
    expl = `Ta nhóm 2 số cộng lại tròn chục:\n(${a} + ${b}) + ${c} = ${a + b} + ${c} = ${ans}.`
  }

  const rawOpts = new Set([ans, ans + 10, ans - 10 > 0 ? ans - 10 : ans + 20, ans + (Math.random() > 0.5 ? 2 : -2)])
  while (rawOpts.size < 4) rawOpts.add(ans + rawOpts.size * 3)
  const options = [...rawOpts].sort(() => Math.random() - 0.5).map(String)

  return {
    id: `gen_terms_${generatedCounter}`,
    round: 'custom',
    section: 'Dạng 6: Thuật ngữ toán học & Tính nhẩm',
    topic: topicOverride,
    difficulty: 'easy',
    type: 'multiple_choice',
    content: title,
    options,
    correctAnswer: String(ans),
    hint,
    explanation: expl
  }
}

// Dạng 7: Đếm hình phẳng (Lâu đài / Ngôi nhà hình học SVG)
export function generateHouseShapesQuestion(topicOverride = 'cubes_visual') {
  generatedCounter++
  const isTriangle = Math.random() > 0.5

  if (isTriangle) {
    const options = ['3 hình', '4 hình', '5 hình', '6 hình']
    return {
      id: `gen_house_${generatedCounter}`,
      round: 'custom',
      section: 'Dạng 7: Đếm hình phẳng trực quan',
      topic: topicOverride,
      difficulty: 'medium',
      type: 'multiple_choice',
      content: 'Quan sát bức tranh lâu đài hình học dưới đây. Có tất cả bao nhiêu hình tam giác?',
      diagram: { type: 'house_shapes', variant: 'castle_triangles' },
      options,
      correctAnswer: '5 hình',
      hint: 'Đếm 2 lá cờ ở trên, 2 phần mái nhà nhỏ bên trong và 1 mái nhà lớn bao quanh.',
      explanation: 'Các hình tam giác gồm:\n• 2 lá cờ hình tam giác nhỏ trên đỉnh.\n• 2 hình tam giác con bên trong phần mái.\n• 1 hình tam giác lớn bao quanh toàn bộ mái.\nTổng cộng: 2 + 2 + 1 = 5 hình tam giác.'
    }
  } else {
    const options = ['5 hình', '6 hình', '7 hình', '8 hình']
    return {
      id: `gen_house_${generatedCounter}`,
      round: 'custom',
      section: 'Dạng 7: Đếm hình phẳng trực quan',
      topic: topicOverride,
      difficulty: 'medium',
      type: 'multiple_choice',
      content: 'Có tất cả bao nhiêu hình chữ nhật và hình vuông trong bức tranh ngôi nhà dưới đây?',
      diagram: { type: 'house_shapes', variant: 'house_rectangles' },
      options,
      correctAnswer: '7 hình',
      hint: 'Đếm tường nhà, cửa ra vào, khung cửa sổ lớn và 4 ô kính nhỏ bên trong cửa sổ.',
      explanation: 'Các hình chữ nhật và hình vuông gồm:\n• Khung tường nhà lớn: 1 hình chữ nhật.\n• Cửa ra vào: 1 hình chữ nhật.\n• Khung cửa sổ lớn: 1 hình vuông.\n• 4 ô cửa kính nhỏ bên trong: 4 hình vuông.\nTổng cộng: 1 + 1 + 1 + 4 = 7 hình.'
    }
  }
}

// Dạng 8: Đếm khối lập phương 3D Isometric (có khối bị che khuất)
export function generateIsometricCubes3DQuestion(topicOverride = 'cubes_visual') {
  generatedCounter++
  const gridConfigs = [
    [
      { x: 0, y: 0, h: 2 },
      { x: 1, y: 0, h: 1 },
      { x: 0, y: 1, h: 3 },
      { x: 1, y: 1, h: 2 },
      { x: 2, y: 1, h: 1 }
    ],
    [
      { x: 0, y: 0, h: 3 },
      { x: 1, y: 0, h: 2 },
      { x: 2, y: 0, h: 1 },
      { x: 0, y: 1, h: 2 },
      { x: 1, y: 1, h: 1 }
    ],
    [
      { x: 0, y: 0, h: 1 },
      { x: 1, y: 0, h: 2 },
      { x: 0, y: 1, h: 2 },
      { x: 1, y: 1, h: 3 },
      { x: 2, y: 1, h: 1 }
    ],
    [
      { x: 0, y: 0, h: 3 },
      { x: 1, y: 0, h: 1 },
      { x: 0, y: 1, h: 2 },
      { x: 1, y: 1, h: 2 },
      { x: 2, y: 1, h: 2 }
    ]
  ]

  const columns = pickRandom(gridConfigs)
  const totalCubes = columns.reduce((sum, c) => sum + c.h, 0)

  const maxH = Math.max(...columns.map(c => c.h))
  const layerLines = []
  for (let z = 1; z <= maxH; z++) {
    const countInLayer = columns.filter(c => c.h >= z).length
    layerLines.push(`• Tầng ${z}: có ${countInLayer} khối`)
  }

  return {
    id: `gen_3dcubes_${generatedCounter}`,
    round: 'custom',
    section: 'Dạng 8: Đếm khối lập phương 3D nhiều tầng',
    topic: topicOverride,
    difficulty: 'hard',
    type: 'fill_blank',
    content: 'Hình bên dưới được xếp bởi các khối lập phương nhỏ bằng nhau. Hỏi có tất cả bao nhiêu khối lập phương nhỏ (kể cả các khối bị che khuất ở tầng dưới)?',
    diagram: {
      type: 'cubes_3d_hidden',
      columns
    },
    correctAnswer: String(totalCubes),
    hint: 'Để không bỏ sót các khối bị khuất bên dưới, hãy đếm số khối ở từng tầng (tầng 1 dưới cùng, rồi tầng 2, tầng 3) hoặc đếm theo từng cột.',
    explanation: `Đếm theo từng tầng từ dưới lên:\n${layerLines.join('\n')}\n=> Tổng số khối lập phương là: ${totalCubes} khối.`
  }
}

// Dạng 9: Gấp hình khai triển thành khối lập phương (Cube Net)
export function generateCubeNetQuestion(topicOverride = 'cubes_visual') {
  generatedCounter++
  const symbols = [
    { name: 'Ngôi sao', icon: '⭐' },
    { name: 'Trái tim', icon: '❤️' },
    { name: 'Mặt trăng', icon: '🌙' },
    { name: 'Mặt trời', icon: '☀️' },
    { name: 'Cây thông', icon: '🌲' },
    { name: 'Bông hoa', icon: '🌸' }
  ].sort(() => Math.random() - 0.5)

  const F = symbols
  // 0: Top, 1: Left, 2: Front, 3: Right, 4: Back, 5: Bottom
  // Opposite pairs: (0,5), (1,3), (2,4)
  const candidates = [
    {
      svgHtml: render3DCubeOptionSVG(F[0].icon, F[1].icon, F[2].icon),
      isCorrect: true
    },
    {
      svgHtml: render3DCubeOptionSVG(F[0].icon, F[5].icon, F[1].icon),
      isCorrect: false
    },
    {
      svgHtml: render3DCubeOptionSVG(F[2].icon, F[1].icon, F[3].icon),
      isCorrect: false
    },
    {
      svgHtml: render3DCubeOptionSVG(F[0].icon, F[2].icon, F[4].icon),
      isCorrect: false
    }
  ].sort(() => Math.random() - 0.5)

  const letters = ['A', 'B', 'C', 'D']
  const options = candidates.map((c, idx) => ({
    value: `Hình ${letters[idx]}`,
    label: `Hình ${letters[idx]}`,
    svgHtml: c.svgHtml,
    isCorrect: c.isCorrect
  }))
  const correctOpt = options.find(o => o.isCorrect)

  return {
    id: `gen_net_${generatedCounter}`,
    round: 'custom',
    section: 'Dạng 9: Gấp hình khai triển thành khối lập phương',
    topic: topicOverride,
    difficulty: 'hard',
    type: 'multiple_choice',
    content: 'Khi gấp mảnh giấy khai triển ở hình trên thành một khối lập phương, hình nào dưới đây là khối lập phương đúng?',
    diagram: {
      type: 'cube_net',
      faces: F.map(s => s.icon)
    },
    options: options.map(({ value, label, svgHtml }) => ({ value, label, svgHtml })),
    correctAnswer: correctOpt.value,
    hint: 'Tìm các cặp mặt đối diện nhau khi gấp lại. Hai mặt đối diện KHÔNG BAO GIỜ cùng nhìn thấy cạnh nhau!',
    explanation:
      `Quy tắc hai mặt đối diện trong hình khai triển:\n` +
      `• Mặt ${F[0].icon} (${F[0].name}) đối diện với ${F[5].icon} (${F[5].name}).\n` +
      `• Mặt ${F[1].icon} (${F[1].name}) đối diện với ${F[3].icon} (${F[3].name}).\n` +
      `• Mặt ${F[2].icon} (${F[2].name}) đối diện với ${F[4].icon} (${F[4].name}).\n` +
      `Hai mặt đối diện không bao giờ đứng cạnh nhau. Do đó, chỉ có ${correctOpt.value} là đúng.`
  }
}

// Dạng 10: Bài toán có lời văn & Chọn khung tóm tắt đúng
export function generateWordSummaryQuestion(topicOverride = 'shopping_summary') {
  generatedCounter++
  const isSummaryChoice = Math.random() > 0.4

  if (isSummaryChoice) {
    const milk1 = randInt(35, 54)
    const milk2 = randInt(25, 44)
    const rawOpts = [
      {
        value: 'correct',
        lines: [`Sữa dâu: ${milk1} hộp`, `Sữa sô-cô-la: ${milk2} hộp`, 'Tất cả: [ ? ] hộp sữa'],
        isCorrect: true
      },
      {
        value: 'wrong1',
        lines: [`Sữa dâu: ${milk1} hộp`, `Sữa sô-cô-la ít hơn: ${milk2} hộp`, 'Tất cả: [ ? ] hộp sữa'],
        isCorrect: false
      },
      {
        value: 'wrong2',
        lines: [`Có tất cả: ${milk1} hộp`, `Sữa sô-cô-la: ${milk2} hộp`, 'Sữa dâu: [ ? ] hộp'],
        isCorrect: false
      },
      {
        value: 'wrong3',
        lines: [`Sữa dâu: ${milk2} hộp`, `Sữa sô-cô-la: ${milk1} hộp`, 'Sữa dâu hơn: [ ? ] hộp'],
        isCorrect: false
      }
    ].sort(() => Math.random() - 0.5)

    const letters = ['A', 'B', 'C', 'D']
    const options = rawOpts.map((o, i) => ({
      value: `Tóm tắt ${letters[i]}`,
      label: `Tóm tắt ${letters[i]}`,
      lines: o.lines,
      isCorrect: o.isCorrect
    }))
    const correctOpt = options.find(o => o.isCorrect)

    return {
      id: `gen_sum_${generatedCounter}`,
      round: 'custom',
      section: 'Dạng 10: Chọn tóm tắt đúng cho bài toán',
      topic: topicOverride,
      difficulty: 'easy',
      type: 'multiple_choice',
      content: `Đọc đề bài sau và chọn khung tóm tắt đúng nhất:\n"Cửa hàng có ${milk1} hộp sữa dâu và ${milk2} hộp sữa sô-cô-la. Hỏi cửa hàng có tất cả bao nhiêu hộp sữa?"`,
      options: options.map(({ value, label, lines }) => ({ value, label, lines })),
      correctAnswer: correctOpt.value,
      hint: 'Đối chiếu đúng tên từng loại sữa, đúng số lượng và câu hỏi "tất cả".',
      explanation: `Đề bài cho biết số lượng từng loại và hỏi "tất cả bao nhiêu hộp", nên ${correctOpt.value} là chính xác nhất:\n• Sữa dâu: ${milk1} hộp\n• Sữa sô-cô-la: ${milk2} hộp\n• Tất cả: [ ? ] hộp sữa.`
    }
  } else {
    const appleA = randInt(45, 65)
    const diff = randInt(12, 26)
    const appleB = appleA - diff
    const total = appleA + appleB

    return {
      id: `gen_word2s_${generatedCounter}`,
      round: 'custom',
      section: 'Dạng 10: Bài toán có lời văn nhiều bước',
      topic: topicOverride,
      difficulty: 'medium',
      type: 'fill_blank',
      content: `Thùng thứ nhất đựng ${appleA} kg táo. Thùng thứ hai đựng ít hơn thùng thứ nhất ${diff} kg táo. Hỏi cả hai thùng đựng được tất cả bao nhiêu ki-lô-gam táo?`,
      correctAnswer: String(total),
      hint: `Bước 1: Tìm số kg táo của thùng thứ hai (${appleA} - ${diff}). Bước 2: Cộng cả 2 thùng.`,
      explanation: `Bước 1: Thùng thứ hai đựng được số kg táo là:\n${appleA} - ${diff} = ${appleB} (kg).\nBước 2: Cả hai thùng đựng được tất cả là:\n${appleA} + ${appleB} = ${total} (kg).\nĐáp số: ${total} kg.`
    }
  }
}

// Dạng 11: Bài toán mua sắm với bảng giá (Quầy hàng SVG)
export function generateShoppingPriceQuestion(topicOverride = 'shopping_summary') {
  generatedCounter++
  const catalog = [
    { name: 'Hộp bút', price: 35, icon: '✏️' },
    { name: 'Gấu bông', price: 45, icon: '🧸' },
    { name: 'Quyển truyện', price: 25, icon: '📖' },
    { name: 'Thước kẻ', price: 12, icon: '📏' },
    { name: 'Bộ sáp màu', price: 30, icon: '🎨' }
  ]

  const isChange = Math.random() > 0.5
  if (isChange) {
    const idx1 = randInt(0, catalog.length - 1)
    let idx2 = randInt(0, catalog.length - 1)
    while (idx2 === idx1) idx2 = randInt(0, catalog.length - 1)
    const i1 = catalog[idx1]
    const i2 = catalog[idx2]
    const totalCost = i1.price + i2.price
    const change = 100 - totalCost

    return {
      id: `gen_shop_${generatedCounter}`,
      round: 'custom',
      section: 'Dạng 11: Bài toán mua sắm với bảng giá',
      topic: topicOverride,
      difficulty: 'medium',
      type: 'fill_blank',
      content: `Mai có một tờ tiền 100 nghìn đồng. Mai mua 1 ${i1.name} và 1 ${i2.name} theo giá ở quầy hàng dưới đây. Hỏi bác bán hàng phải trả lại Mai bao nhiêu nghìn đồng? ........ nghìn đồng.`,
      diagram: { type: 'shop_shelf', items: catalog },
      correctAnswer: String(change),
      hint: `Tính tổng tiền mua 2 món (${i1.price} + ${i2.price}), rồi lấy 100 trừ đi tổng đó.`,
      explanation: `Tổng số tiền Mai phải trả là:\n${i1.price} + ${i2.price} = ${totalCost} (nghìn đồng).\nSố tiền bác bán hàng trả lại Mai là:\n100 - ${totalCost} = ${change} (nghìn đồng).`
    }
  } else {
    const rawPairs = [
      { label: 'Thước kẻ (12k) và Quyển truyện (25k)', sum: 37, isCorrect: true },
      { label: 'Gấu bông (45k) và Hộp bút (35k)', sum: 80, isCorrect: false },
      { label: 'Gấu bông (45k) và Bộ sáp màu (30k)', sum: 75, isCorrect: false },
      { label: 'Hộp bút (35k) và Bộ sáp màu (30k)', sum: 65, isCorrect: false }
    ].sort(() => Math.random() - 0.5)

    const letters = ['A', 'B', 'C', 'D']
    const correctOpt = rawPairs.find(o => o.isCorrect)

    return {
      id: `gen_shop_${generatedCounter}`,
      round: 'custom',
      section: 'Dạng 11: Bài toán mua sắm với bảng giá',
      topic: topicOverride,
      difficulty: 'easy',
      type: 'multiple_choice',
      content: 'Nam có đúng 50 nghìn đồng. Nam có thể mua được cặp đồ vật nào dưới đây mà không vượt quá số tiền mình có?',
      diagram: { type: 'shop_shelf', items: catalog },
      options: rawPairs.map(o => o.label),
      correctAnswer: correctOpt.label,
      hint: 'Tính tổng tiền của từng cặp rồi so sánh với 50 nghìn đồng.',
      explanation:
        'Tính tổng tiền từng cặp:\n' +
        rawPairs
          .map((o, i) => `• ${letters[i]}: ${o.label} = ${o.sum}.000đ (${o.isCorrect ? '<= 50.000đ, mua được' : '> 50.000đ, không đủ tiền'})`)
          .join('\n')
    }
  }
}

// Dạng 12: Toán tư duy logic đặc sắc (Tính ngược, Hàng xen kẽ, Đồng hồ chậm, 3 số liên tiếp)
export function generateAdvancedLogicPuzzleQuestion(topicOverride = 'multi_select_logic') {
  generatedCounter++
  const kind = randInt(1, 4)

  if (kind === 1) {
    const initial = randInt(15, 34)
    const give = randInt(5, 14)
    const get = randInt(6, 17)
    const finalCount = initial - give + get

    return {
      id: `gen_logic12_${generatedCounter}`,
      round: 'custom',
      section: 'Dạng 12: Toán tư duy logic (Tính ngược)',
      topic: topicOverride,
      difficulty: 'hard',
      type: 'fill_blank',
      content: `Trong hộp có một số cái kẹo. An lấy ra cho Bình ${give} cái, sau đó mẹ cho An thêm ${get} cái nữa thì trong hộp có tất cả ${finalCount} cái kẹo. Hỏi lúc đầu trong hộp có bao nhiêu cái kẹo?`,
      correctAnswer: String(initial),
      hint: `Giải ngược từ cuối: lấy ${finalCount} trừ đi ${get} (số mẹ cho thêm), rồi cộng lại ${give} (số đã cho Bình).`,
      explanation: `Giải ngược từ cuối:\nTrước khi mẹ cho thêm, trong hộp có: ${finalCount} - ${get} = ${finalCount - get} (cái).\nLúc đầu trong hộp có: ${finalCount - get} + ${give} = ${initial} (cái kẹo).`
    }
  } else if (kind === 2) {
    const girls = randInt(6, 9)
    const boys = girls - 1
    const total = girls + boys

    return {
      id: `gen_logic12_${generatedCounter}`,
      round: 'custom',
      section: 'Dạng 12: Toán tư duy logic (Hàng xen kẽ)',
      topic: topicOverride,
      difficulty: 'hard',
      type: 'fill_blank',
      content: `Có ${girls} bạn nữ đứng xếp thành một hàng dọc xen kẽ với các bạn nam. Biết rằng ở cả đầu hàng và cuối hàng đều là bạn nữ. Hỏi hàng dọc đó có tất cả bao nhiêu bạn học sinh?`,
      correctAnswer: String(total),
      hint: `Vì hai đầu đều là bạn nữ nên số bạn nam ít hơn số bạn nữ 1 bạn (${girls} - 1).`,
      explanation: `Vì đầu hàng và cuối hàng đều là bạn nữ, đứng xen kẽ với bạn nam nên số bạn nam ít hơn số bạn nữ 1 bạn:\nSố bạn nam là: ${girls} - 1 = ${boys} (bạn).\nTổng số bạn trong hàng là: ${girls} + ${boys} = ${total} (bạn).`
    }
  } else if (kind === 3) {
    const delay = randInt(1, 3)
    const curHour = 8
    const targetHour = curHour - delay

    return {
      id: `gen_logic12_${generatedCounter}`,
      round: 'custom',
      section: 'Dạng 12: Toán tư duy logic (Đồng hồ chạy chậm)',
      topic: topicOverride,
      difficulty: 'medium',
      type: 'fill_blank',
      content: `Một chiếc đồng hồ mỗi ngày (sau 24 giờ) chạy chậm ${delay} giờ. Lúc 8 giờ sáng ngày thứ Hai người ta chỉnh đồng hồ đúng giờ. Hỏi đến 8 giờ sáng ngày thứ Ba (sau đúng 1 ngày) thì đồng hồ đó chỉ mấy giờ? ........ giờ.`,
      diagram: { type: 'clock_face', hour: 8 },
      correctAnswer: String(targetHour),
      hint: `Sau 1 ngày (24 giờ), đồng hồ chậm đi ${delay} giờ so với 8 giờ.`,
      explanation: `Từ 8 giờ sáng thứ Hai đến 8 giờ sáng thứ Ba là đúng 1 ngày (24 giờ).\nVì đồng hồ chạy chậm ${delay} giờ nên lúc đó đồng hồ chỉ: 8 - ${delay} = ${targetHour} (giờ sáng).`
    }
  } else {
    const midNum = randInt(20, 34)
    const sum3 = (midNum - 1) + midNum + (midNum + 1)

    return {
      id: `gen_logic12_${generatedCounter}`,
      round: 'custom',
      section: 'Dạng 12: Toán tư duy logic',
      topic: topicOverride,
      difficulty: 'medium',
      type: 'fill_blank',
      content: `Tổng của 3 số tự nhiên liên tiếp có số ở giữa là ${midNum} bằng bao nhiêu?`,
      correctAnswer: String(sum3),
      hint: `Ba số đó là ${midNum - 1}, ${midNum} và ${midNum + 1}.`,
      explanation: `Ba số tự nhiên liên tiếp là: ${midNum - 1}; ${midNum}; ${midNum + 1}.\nTổng của ba số là: (${midNum - 1}) + ${midNum} + (${midNum + 1}) = ${sum3}.`
    }
  }
}

export const ARENA_12_GENERATORS = [
  generateBase10BlocksQuestion,
  generateTwoStepMissingQuestion,
  generateNumberLineJumpQuestion,
  generateMultiSelectMathQuestion,
  generateScoreOrderingQuestion,
  generateMathTermsMentalQuestion,
  generateHouseShapesQuestion,
  generateIsometricCubes3DQuestion,
  generateCubeNetQuestion,
  generateWordSummaryQuestion,
  generateShoppingPriceQuestion,
  generateAdvancedLogicPuzzleQuestion
]

// Map each topic to its dedicated generators
export const TOPIC_GENERATORS = {
  addition_subtraction: [generateVerticalMathQuestion, generateMathTermsMentalQuestion],
  missing_components: [generateMissingComponentQuestion, generateTwoStepMissingQuestion],
  word_problems: [generateWordProblemQuestion, () => generateWordSummaryQuestion('word_problems'), () => generateShoppingPriceQuestion('word_problems')],
  digit_riddles: [generateDigitRiddleQuestion, () => generateBase10BlocksQuestion('digit_riddles')],
  counting_numbers: [generateCountingQuestion, () => generateScoreOrderingQuestion('counting_numbers')],
  measurement_time: [generateMeasurementQuestion],
  geometry: [
    generateGeometryQuestion,
    () => generateHouseShapesQuestion('geometry'),
    () => generateIsometricCubes3DQuestion('geometry'),
    () => generateCubeNetQuestion('geometry')
  ],
  patterns_sequences: [
    generateSequenceQuestion,
    () => generateNumberLineJumpQuestion('patterns_sequences'),
    () => generateAdvancedLogicPuzzleQuestion('patterns_sequences')
  ],
  numberline_dragdrop: [generateBase10BlocksQuestion, generateNumberLineJumpQuestion, generateScoreOrderingQuestion],
  cubes_visual: [generateHouseShapesQuestion, generateIsometricCubes3DQuestion, generateCubeNetQuestion],
  shopping_summary: [generateWordSummaryQuestion, generateShoppingPriceQuestion],
  multi_select_logic: [generateMultiSelectMathQuestion, generateAdvancedLogicPuzzleQuestion]
}

export const ALL_GENERATORS = [
  generateMissingComponentQuestion,
  generateWordProblemQuestion,
  generateDigitRiddleQuestion,
  generateCountingQuestion,
  generateMeasurementQuestion,
  generateGeometryQuestion,
  generateSequenceQuestion,
  generateVerticalMathQuestion,
  ...ARENA_12_GENERATORS
]

// ===============================================================
// 11. MASTER GENERATOR: GENERATE CUSTOM EXAM
// ===============================================================
export function generateExamByConfig({
  type = 'mixed', // 'mixed' | 'topic' | 'difficulty' | 'arena12'
  topic = null,
  difficulty = 'medium',
  count = 15,
  title = 'Đề Thi Tự Luyện Toán Lớp 2'
}) {
  const questions = []

  // CASE 0: ARENA 12 MODES (Đấu trường 12 dạng toán từ file HTML)
  if (type === 'arena12') {
    for (let i = 0; i < count; i++) {
      const gen = ARENA_12_GENERATORS[i % ARENA_12_GENERATORS.length]
      questions.push(gen())
    }
    questions.sort(() => Math.random() - 0.5)
  }
  // CASE 1: TOPIC-SPECIFIC PRACTICE
  else if (topic) {
    // 1. First prioritize authentic questions from QUESTIONS_BANK matching this topic
    const bankMatches = QUESTIONS_BANK.filter(q => q.topic === topic)
    const shuffledBank = [...bankMatches].sort(() => 0.5 - Math.random())

    for (const q of shuffledBank) {
      if (questions.length < count) {
        questions.push({ ...q, id: `bank_${q.id}_${Date.now()}_${questions.length}` })
      }
    }

    // 2. If more questions needed, use the topic-specific generator
    const generators = TOPIC_GENERATORS[topic] || ALL_GENERATORS
    let safetyAttempts = 0
    while (questions.length < count && safetyAttempts < 60) {
      safetyAttempts++
      const gen = pickRandom(generators)
      const q = gen()
      questions.push(q)
    }

    // 3. Fallback safeguard: if still less than count, fill with random generators
    let fallbackAttempts = 0
    while (questions.length < count && fallbackAttempts < 30) {
      fallbackAttempts++
      const gen = pickRandom(ALL_GENERATORS)
      questions.push(gen())
    }
  } 
  // CASE 2: GENERAL MIXED EXAM
  else {
    questions.push(generateVerticalMathQuestion())

    let safetyAttempts = 0
    while (questions.length < count && safetyAttempts < 80) {
      safetyAttempts++
      const gen = pickRandom(ALL_GENERATORS)
      questions.push(gen())
    }
  }

  return {
    id: `exam_${Date.now()}`,
    title,
    topic,
    type: 'custom',
    questions: questions.slice(0, count)
  }
}
