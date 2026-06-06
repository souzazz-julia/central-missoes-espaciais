import { Telemetria } from "../types/telemetria";

export type NivelAlerta = "normal" | "critico";

export interface ParametroAlerta {
  chave: keyof Telemetria;
  rotulo: string;
  unidade: string;
  valor: number;
  nivel: NivelAlerta;
  motivo: string;
}

interface RegraLimite {
  rotulo: string;
  unidade: string;
  min: number;
  max: number;
}

// Faixas consideradas seguras para cada parâmetro monitorado.
const LIMITES: Record<keyof Telemetria, RegraLimite> = {
  temperatura: { rotulo: "Temperatura", unidade: "°C", min: -40, max: 60 },
  energia: { rotulo: "Energia", unidade: "%", min: 20, max: 100 },
  sinal: { rotulo: "Comunicação", unidade: "%", min: 30, max: 100 },
  altitude: { rotulo: "Estabilidade orbital", unidade: "km", min: 300, max: 600 },
};

export function avaliarTelemetria(telemetria: Telemetria): ParametroAlerta[] {
  return (Object.keys(LIMITES) as (keyof Telemetria)[]).map((chave) => {
    const regra = LIMITES[chave];
    const valor = telemetria[chave];
    const critico = valor < regra.min || valor > regra.max;

    return {
      chave,
      rotulo: regra.rotulo,
      unidade: regra.unidade,
      valor,
      nivel: critico ? "critico" : "normal",
      motivo: critico
        ? `Fora da faixa segura (${regra.min} a ${regra.max} ${regra.unidade})`
        : "Dentro da faixa segura",
    };
  });
}

export function alertasCriticos(telemetria: Telemetria): ParametroAlerta[] {
  return avaliarTelemetria(telemetria).filter((p) => p.nivel === "critico");
}
