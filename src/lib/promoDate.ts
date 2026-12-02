const THAI_MONTHS = [
  'มกราคม',
  'กุมภาพันธ์',
  'มีนาคม',
  'เมษายน',
  'พฤษภาคม',
  'มิถุนายน',
  'กรกฎาคม',
  'สิงหาคม',
  'กันยายน',
  'ตุลาคม',
  'พฤศจิกายน',
  'ธันวาคม',
];

export interface ThaiMonthEndPromo {
  endDateText: string;
  daysLeftText: string;
}

export function getThaiMonthEndPromo(): ThaiMonthEndPromo {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Bangkok',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(now);

  const year = Number(parts.find((p) => p.type === 'year')?.value ?? now.getFullYear());
  const month = Number(parts.find((p) => p.type === 'month')?.value ?? now.getMonth() + 1);
  const day = Number(parts.find((p) => p.type === 'day')?.value ?? now.getDate());

  // Passing 1-indexed month with day 0 returns exact last day of that month (28/29/30/31)
  const lastDay = new Date(year, month, 0).getDate();
  const thaiYear = year + 543;
  const thaiMonth = THAI_MONTHS[month - 1] ?? '';
  const daysLeft = Math.max(0, lastDay - day);

  return {
    endDateText: `${lastDay} ${thaiMonth} ${thaiYear}`,
    daysLeftText: daysLeft === 0 ? 'วันสุดท้ายวันนี้!' : `เหลืออีก ${daysLeft} วัน`,
  };
}
