import { Invoice } from "../../../shared/interfaces/invoices/invoice.interface";
import { Route } from "../../../shared/interfaces/resources/route.interface";

export interface CreateMissing {
        value: string;
        invoices: Invoice[];
        missing_type?: string;
        route?: Route;
        comments: string;
        fk_missing_type?: number;
        fk_liable: number;
        fk_client?:string;
}