import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { Missao } from "../interfaces/missao";
import { Telemetria } from "../types/telemetria";
import {
  Configuracoes,
  obterConfiguracoes,
  obterMissoes,
  salvarConfiguracoes,
  salvarMissoes,
} from "../services/storage";

interface MissaoContextData {
  missoes: Missao[];
  config: Configuracoes;
  carregando: boolean;
  adicionarMissao: (missao: Omit<Missao, "id">) => Promise<void>;
  atualizarTelemetria: (id: number, telemetria: Telemetria) => Promise<void>;
  removerMissao: (id: number) => Promise<void>;
  atualizarConfig: (config: Configuracoes) => Promise<void>;
}

const MissaoContext = createContext<MissaoContextData>({} as MissaoContextData);

export function MissaoProvider({ children }: { children: ReactNode }) {
  const [missoes, setMissoes] = useState<Missao[]>([]);
  const [config, setConfig] = useState<Configuracoes>({
    operador: "Operador",
    alertasSonoros: true,
  });
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    const [missoesSalvas, configSalva] = await Promise.all([
      obterMissoes(),
      obterConfiguracoes(),
    ]);
    setMissoes(missoesSalvas);
    setConfig(configSalva);
    setCarregando(false);
  }

  async function adicionarMissao(missao: Omit<Missao, "id">) {
    const id = missoes.length > 0 ? Math.max(...missoes.map((m) => m.id)) + 1 : 1;
    const novaLista = [...missoes, { ...missao, id }];
    setMissoes(novaLista);
    await salvarMissoes(novaLista);
  }

  async function atualizarTelemetria(id: number, telemetria: Telemetria) {
    const novaLista = missoes.map((m) =>
      m.id === id ? { ...m, telemetria } : m
    );
    setMissoes(novaLista);
    await salvarMissoes(novaLista);
  }

  async function removerMissao(id: number) {
    const novaLista = missoes.filter((m) => m.id !== id);
    setMissoes(novaLista);
    await salvarMissoes(novaLista);
  }

  async function atualizarConfig(novaConfig: Configuracoes) {
    setConfig(novaConfig);
    await salvarConfiguracoes(novaConfig);
  }

  return (
    <MissaoContext.Provider
      value={{
        missoes,
        config,
        carregando,
        adicionarMissao,
        atualizarTelemetria,
        removerMissao,
        atualizarConfig,
      }}
    >
      {children}
    </MissaoContext.Provider>
  );
}

export function useMissoes() {
  return useContext(MissaoContext);
}
