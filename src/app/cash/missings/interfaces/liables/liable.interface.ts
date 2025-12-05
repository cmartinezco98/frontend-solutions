import { Position } from "./position.interface";

export interface Liable {
    pk_liable: number;
    name: string;
    boss_pk: number;
    position: Position;
}