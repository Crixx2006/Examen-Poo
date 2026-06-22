import { ITransporte } from "./ITransporte";

export class Barco implements ITransporte {
    entregar(): void {
        console.log("Entregando por barco");
    }
}