import { Text, View, TouchableOpacity, StyleSheet } from "react-native";
import { Missao } from "../interfaces/missao";
import { alertasCriticos } from "../services/alertas";
import { cores } from "../styles/tema";

interface MissaoCardProps {
  missao: Missao;
  onPress: () => void;
}

const ROTULO_STATUS: Record<Missao["status"], string> = {
  planejada: "Planejada",
  ativa: "Ativa",
  encerrada: "Encerrada",
};

export function MissaoCard({ missao, onPress }: MissaoCardProps) {
  const criticos = alertasCriticos(missao.telemetria);
  const temAlerta = criticos.length > 0;

  return (
    <TouchableOpacity style={estilos.card} onPress={onPress} activeOpacity={0.8}>
      <View style={estilos.linha}>
        <Text style={estilos.nome}>{missao.nome}</Text>
        <View
          style={[
            estilos.badge,
            { backgroundColor: temAlerta ? cores.critico : cores.normal },
          ]}
        >
          <Text style={estilos.badgeTexto}>
            {temAlerta ? `${criticos.length} alerta(s)` : "Nominal"}
          </Text>
        </View>
      </View>

      <Text style={estilos.meta}>
        {ROTULO_STATUS[missao.status]} · {missao.tripulacao} tripulante(s)
      </Text>

      <View style={estilos.telemetria}>
        <Text style={estilos.param}>{missao.telemetria.temperatura}°C</Text>
        <Text style={estilos.param}>{missao.telemetria.energia}% bat.</Text>
        <Text style={estilos.param}>{missao.telemetria.sinal}% sinal</Text>
        <Text style={estilos.param}>{missao.telemetria.altitude} km</Text>
      </View>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  card: {
    backgroundColor: cores.superficie,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  linha: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  nome: {
    fontSize: 17,
    fontWeight: "bold",
    color: cores.texto,
    flex: 1,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeTexto: {
    color: "#0a0e1a",
    fontSize: 12,
    fontWeight: "700",
  },
  meta: {
    color: cores.textoSecundario,
    fontSize: 13,
    marginTop: 6,
  },
  telemetria: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 12,
  },
  param: {
    color: cores.destaque,
    fontSize: 13,
    fontWeight: "600",
  },
});
