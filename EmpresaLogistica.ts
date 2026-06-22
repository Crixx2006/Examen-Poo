import { ITransporte } from "./ITransporte";
export abstract class EmpresaLogistica {
    abstract crearTransporte(): ITransporte;
    planificarEntrega(): void {
        const transporte = this.crearTransporte();
        transporte.entregar();
}
}