export type CaseStatus = '進行中' | '完了' | '請求待ち' | '入金遅延';

export interface InvoiceItem {
  label: string;
  amt: number;
  status: '入金済' | '未入金';
  date: string;
}

export interface CostBreakdown {
  labor: number;
  material: number;
  subcontract: number;
  other: number;
}

export interface ConstructionCase {
  id: number;
  name: string;
  client: string;
  type: string;
  invoice: number;
  cost: number;
  progress: number;
  status: CaseStatus;
  date: string;
  costs: CostBreakdown;
  invoices: InvoiceItem[];
}

export const initialCases: ConstructionCase[] = [
  {
    id: 1, name: '渋谷区 飲食店 内装改修工事', client: '株式会社フードライフ', type: '内装工事',
    invoice: 4200000, cost: 2940000, progress: 100, status: '請求待ち', date: '2026-04',
    costs: { labor: 1470000, material: 882000, subcontract: 441000, other: 147000 },
    invoices: [
      { label: '中間払い 50%', amt: 2100000, status: '入金済', date: '2026-02-15' },
      { label: '完了払い 50%', amt: 2100000, status: '未入金', date: '2026-05-01' },
    ],
  },
  {
    id: 2, name: '港区 オフィス 空調設備工事', client: 'テクノホールディングス', type: '設備工事',
    invoice: 7800000, cost: 4680000, progress: 65, status: '進行中', date: '2026-05',
    costs: { labor: 1872000, material: 1872000, subcontract: 702000, other: 234000 },
    invoices: [
      { label: '着手金 30%', amt: 2340000, status: '入金済', date: '2026-03-10' },
      { label: '中間払い 40%', amt: 3120000, status: '未入金', date: '2026-06-01' },
      { label: '完了払い 30%', amt: 2340000, status: '未入金', date: '2026-08-01' },
    ],
  },
  {
    id: 3, name: '新宿区 マンション 給排水工事', client: '都市開発コーポレーション', type: '設備工事',
    invoice: 3100000, cost: 2170000, progress: 100, status: '完了', date: '2026-03',
    costs: { labor: 868000, material: 868000, subcontract: 325500, other: 108500 },
    invoices: [{ label: '一括払い', amt: 3100000, status: '入金済', date: '2026-04-05' }],
  },
  {
    id: 4, name: '品川区 店舗 電気設備工事', client: 'リテールプロジェクト', type: '電気工事',
    invoice: 2600000, cost: 1820000, progress: 40, status: '進行中', date: '2026-05',
    costs: { labor: 728000, material: 728000, subcontract: 273000, other: 91000 },
    invoices: [
      { label: '着手金 30%', amt: 780000, status: '入金済', date: '2026-04-20' },
      { label: '完了払い 70%', amt: 1820000, status: '未入金', date: '2026-07-01' },
    ],
  },
  {
    id: 5, name: '目黒区 住宅 リフォーム工事', client: '個人 山田様', type: '内装工事',
    invoice: 980000, cost: 686000, progress: 100, status: '入金遅延', date: '2026-03',
    costs: { labor: 274400, material: 274400, subcontract: 103200, other: 34000 },
    invoices: [{ label: '一括払い', amt: 980000, status: '未入金', date: '2026-04-01' }],
  },
  {
    id: 6, name: '渋谷区 クリニック 内装工事', client: '医療法人 青山クリニック', type: '内装工事',
    invoice: 5500000, cost: 3300000, progress: 20, status: '進行中', date: '2026-05',
    costs: { labor: 1320000, material: 1320000, subcontract: 495000, other: 165000 },
    invoices: [
      { label: '着手金 20%', amt: 1100000, status: '入金済', date: '2026-05-01' },
      { label: '中間払い 50%', amt: 2750000, status: '未入金', date: '2026-07-01' },
      { label: '完了払い 30%', amt: 1650000, status: '未入金', date: '2026-09-01' },
    ],
  },
  {
    id: 7, name: '世田谷区 保育園 設備更新', client: '社会福祉法人 さくら会', type: '設備工事',
    invoice: 1850000, cost: 1295000, progress: 100, status: '完了', date: '2026-02',
    costs: { labor: 518000, material: 518000, subcontract: 194250, other: 64750 },
    invoices: [{ label: '一括払い', amt: 1850000, status: '入金済', date: '2026-03-20' }],
  },
];

export function fmt(n: number): string {
  return '¥' + n.toLocaleString();
}

export function grossProfitRate(cost: number, invoice: number): number {
  return Math.round((1 - cost / invoice) * 100);
}

export function statusClass(s: CaseStatus): string {
  switch (s) {
    case '進行中': return 'status-active';
    case '完了': return 'status-done';
    case '請求待ち': return 'status-pending';
    case '入金遅延': return 'status-overdue';
  }
}
