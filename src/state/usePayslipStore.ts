import { create } from "zustand";

type Payslip = {
    id: string;
    fromDate: string;
    toDate: string;
    file: {
        uri: string;
        type: "pdf" | "image";
    }
}

const mockPayslips: Payslip[] = [
    {
        id: "1",
        fromDate: "2025-01-01",
        toDate: "2025-01-31",
        file: {
            uri: "files/payslip1.pdf",
            type: "pdf"
        }
    },
    {
        id: "2",
        fromDate: "2025-02-01",
        toDate: "2025-02-28",
        file: {
            uri: "images/payslip2.png",
            type: "image"
        }
    },
    {
        id: "3",
        fromDate: "2025-03-01",
        toDate: "2025-03-31",
        file: {
            uri: "images/payslip1.pdf",
            type: "pdf"
        }
    },
    {
        id: "4",
        fromDate: "2025-04-01",
        toDate: "2025-04-30",
        file: {
            uri: "images/payslip1.pdf",
            type: "pdf"
        }
    },
    {
        id: "5",
        fromDate: "2025-05-01",
        toDate: "2025-05-31",
        file: {
            uri: "images/payslip2.png",
            type: "pdf"
        }
    }
];


const payslipMap: Record<string, Payslip> = mockPayslips.reduce((acc, payslip) => {
    acc[payslip.id] = payslip;
    return acc;
}, {} as Record<string, Payslip>);


type PayslipStore = {
    payslips: Payslip[];
    getPayslip: (id: string) => Payslip;
};

const usePayslipStore = create<PayslipStore>(() => ({
    payslips: mockPayslips,
    getPayslip: (id: string) => payslipMap[id]
}));

export const usePayslips = () => usePayslipStore((state) => state.payslips);
export const useGetPayslip = (id: string) => usePayslipStore((state) => state.getPayslip(id));