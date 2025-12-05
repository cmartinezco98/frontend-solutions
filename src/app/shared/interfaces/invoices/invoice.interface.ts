export interface Invoice {
    pk_invoice: string;
    value: string
    SAP_document: string;
    created_at: Date;
    type: string;
}