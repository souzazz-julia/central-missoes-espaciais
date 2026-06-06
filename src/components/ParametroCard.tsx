import { Text, View, StyleSheet } from "react-native";
import { ParametroAlerta } from "../services/alertas";
import { cores } from "../styles/tema";

export function ParametroCard({ parametro }: { parametro: ParametroAlerta }) {
  const critico = parametro.nivel === "critico";
  const cor = critico ? cores.critico : cores.normal;

  return (
    <View style={[estilos.card, { borderLeftColor: cor }]}>
      <View style={estilos.linha}>
        <Text style={estilos.rotulo}>{parametro.rotulo}</Text>
        <Text style={[estilos.valor, { color: cor }]}>
          {parametro.valor} {parametro.unidade}
        </Text>
      </View>
      <Text style={estilos.motivo}>{parametro.motivo}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  card: {
    backgroundColor: cores.superficie,
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: cores.borda,
    borderLeftWidth: 4,
  },
  linha: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  rotulo: {
    fontSize: 15,
    fontWeight: "600",
    color: cores.texto,
  },
  valor: {
    fontSize: 16,
    fontWeight: "bold",
  },
  motivo: {
    fontSize: 12,
    color: cores.textoSecundario,
    marginTop: 4,
  },
});
