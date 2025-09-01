export type PayslipFileType = "pdf" | "image";

export type PayslipFile = {
    uri: string;
    type: PayslipFileType;
};

export type Payslip = {
    id: string;
    fromDate: string;
    toDate: string;
    file: PayslipFile;
};
