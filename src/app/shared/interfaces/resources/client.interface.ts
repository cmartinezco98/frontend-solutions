import { Invoice } from "../invoices/invoice.interface";

export interface Client {
    pk_client:string;
    name: string;
    address: string;
    invoices?:Invoice[];
}