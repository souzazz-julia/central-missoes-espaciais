import { StyleSheet } from "react-native";

export const cores = {
  fundo: "#0a0e1a",
  superficie: "#141b2e",
  superficieClara: "#1e2740",
  borda: "#2a3650",
  texto: "#e6ebf5",
  textoSecundario: "#8b96b0",
  destaque: "#4d9fff",
  normal: "#3ddc97",
  critico: "#ff5d5d",
  alerta: "#ffb84d",
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: cores.texto,
  },
  subtitulo: {
    fontSize: 14,
    color: cores.textoSecundario,
    marginTop: 4,
  },
  secaoTitulo: {
    fontSize: 16,
    fontWeight: "bold",
    color: cores.texto,
    marginBottom: 12,
    marginTop: 8,
  },
  card: {
    backgroundColor: cores.superficie,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  cardTitulo: {
    fontSize: 17,
    fontWeight: "bold",
    color: cores.texto,
  },
  cardLinha: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    fontSize: 13,
    color: cores.textoSecundario,
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: cores.superficieClara,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: cores.texto,
  },
  erro: {
    color: cores.critico,
    fontSize: 13,
    marginTop: 6,
  },
  vazio: {
    color: cores.textoSecundario,
    textAlign: "center",
    marginTop: 40,
    fontSize: 15,
  },
});
