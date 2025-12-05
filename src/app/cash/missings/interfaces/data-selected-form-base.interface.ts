import { MissingType } from "../../../shared/interfaces/resources/missing-type.interface";
import { Route } from "../../../shared/interfaces/resources/route.interface";

export interface DataSelectedFormBase {
    route: Route,
    invoiceType: string;
    missingType: MissingType;
}