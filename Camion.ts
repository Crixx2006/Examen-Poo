import { ITransporte } from "./ITransporte";

export class Camion implements ITransporte {
    entregar(): void {
        console.log("Entregando por camion");
    }
}