import AsyncStorage from "@react-native-async-storage/async-storage";
import { Missao } from "../interfaces/missao";

const KEYS = {
  MISSOES: "@central:missoes",
  CONFIG: "@central:config",
};

export interface Configuracoes {
  operador: string;
  alertasSonoros: boolean;
}

const CONFIG_PADRAO: Configuracoes = {
  operador: "Operador",
  alertasSonoros: true,
};

export async function salvarMissoes(missoes: Missao[]) {
  try {
    await AsyncStorage.setItem(KEYS.MISSOES, JSON.stringify(missoes));
  } catch (erro) {
    console.error("Erro ao salvar missões:", erro);
  }
}

export async function obterMissoes(): Promise<Missao[]> {
  try {
    const dados = await AsyncStorage.getItem(KEYS.MISSOES);
    if (!dados) return [];
    const missoes = JSON.parse(dados);
    // Date não é serializável em JSON: reconverte a string para Date ao carregar.
    return missoes.map((m: any) => ({ ...m, inicio: new Date(m.inicio) }));
  } catch (erro) {
    console.error("Erro ao obter missões:", erro);
    return [];
  }
}

export async function salvarConfiguracoes(config: Configuracoes) {
  try {
    await AsyncStorage.setItem(KEYS.CONFIG, JSON.stringify(config));
  } catch (erro) {
    console.error("Erro ao salvar configurações:", erro);
  }
}

export async function obterConfiguracoes(): Promise<Configuracoes> {
  try {
    const dados = await AsyncStorage.getItem(KEYS.CONFIG);
    return dados ? JSON.parse(dados) : CONFIG_PADRAO;
  } catch (erro) {
    console.error("Erro ao obter configurações:", erro);
    return CONFIG_PADRAO;
  }
}
