import { Text, TouchableOpacity, StyleSheet, ViewStyle } from "react-native";
import { cores } from "../styles/tema";

interface BotaoProps {
  titulo: string;
  onPress: () => void;
  variante?: "primario" | "perigo" | "secundario";
  style?: ViewStyle;
}

export function Botao({ titulo, onPress, variante = "primario", style }: BotaoProps) {
  return (
    <TouchableOpacity
      style={[estilos.base, estilos[variante], style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={estilos.texto}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  base: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
  },
  primario: {
    backgroundColor: cores.destaque,
  },
  perigo: {
    backgroundColor: cores.critico,
  },
  secundario: {
    backgroundColor: cores.superficieClara,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  texto: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
  },
});
