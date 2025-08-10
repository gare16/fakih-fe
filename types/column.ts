export type Column<T> = {
  header: string;
  accessor: keyof T;
  className?: string;
  render?: (row: T) => React.ReactNode;
};

export type TagihanRow = {
  id: string;
  customerName: string;
  startReading: number;
  endReading: number;
  usage: number;
  usage0To10: number;
  usage11To20: number;
  usageAbove20: number;
  baseCharge: number;
  cost0To10: number;
  cost11To20: number;
  costAbove20: number;
  totalPayment: number;
  created_at: Date;
  status: string;
  proof: string;
  action?: string;
};

export type UserRow = {
  id: string;
  nik: string;
  nama: string;
  email: string;
  alamat: string;
  role: string;
  action?: string;
};
