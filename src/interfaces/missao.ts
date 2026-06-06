import { StatusMissao } from "../types/statusMissao";
import { Telemetria } from "../types/telemetria";

export interface Missao {
  id: number;
  nome: string;
  tripulacao: number;
  status: StatusMissao;
  inicio: Date;
  telemetria: Telemetria;
}
