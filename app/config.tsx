import { useState } from "react";
import { Text, View, ScrollView, TextInput, Switch, Alert } from "react-native";
import { useRouter } from "expo-router";
import { useMissoes } from "../src/context/MissaoContext";
import { Botao } from "../src/components/Botao";
import { styles, cores } from "../src/styles/tema";

export default function Config() {
  const router = useRouter();
  const { config, atualizarConfig } = useMissoes();

  const [operador, setOperador] = useState(config.operador);
  const [alertasSonoros, setAlertasSonoros] = useState(config.alertasSonoros);
  const [erro, setErro] = useState("");

  async function salvar() {
    if (!operador.trim()) {
      setErro("Informe o nome do operador.");
      return;
    }

    await atualizarConfig({ operador: operador.trim(), alertasSonoros });
    Alert.alert("Configurações salvas", "Preferências atualizadas com sucesso.", [
      { text: "OK", onPress: () => router.back() },
    ]);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <Text style={styles.label}>Nome do operador *</Text>
      <TextInput
        style={styles.input}
        value={operador}
        onChangeText={setOperador}
        placeholderTextColor={cores.textoSecundario}
      />
      {erro !== "" && <Text style={styles.erro}>{erro}</Text>}

      <View style={[styles.card, { marginTop: 20 }]}>
        <View style={styles.cardLinha}>
          <Text style={styles.cardTitulo}>Alertas sonoros</Text>
          <Switch
            value={alertasSonoros}
            onValueChange={setAlertasSonoros}
            trackColor={{ false: cores.borda, true: cores.destaque }}
          />
        </View>
        <Text style={styles.subtitulo}>
          Preferência salva localmente junto às missões.
        </Text>
      </View>

      <View style={{ marginTop: 24 }}>
        <Botao titulo="Salvar configurações" onPress={salvar} />
      </View>
    </ScrollView>
  );
}
