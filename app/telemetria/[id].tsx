import { useState, useEffect } from "react";
import { Text, View, ScrollView, TextInput, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useMissoes } from "../../src/context/MissaoContext";
import { avaliarTelemetria } from "../../src/services/alertas";
import { Telemetria } from "../../src/types/telemetria";
import { ParametroCard } from "../../src/components/ParametroCard";
import { Botao } from "../../src/components/Botao";
import { styles, cores } from "../../src/styles/tema";

type CamposTelemetria = keyof Telemetria;

const CAMPOS: { chave: CamposTelemetria; rotulo: string; unidade: string }[] = [
  { chave: "temperatura", rotulo: "Temperatura", unidade: "°C" },
  { chave: "energia", rotulo: "Energia", unidade: "%" },
  { chave: "sinal", rotulo: "Comunicação", unidade: "%" },
  { chave: "altitude", rotulo: "Altitude orbital", unidade: "km" },
];

export default function TelemetriaMissao() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { missoes, atualizarTelemetria, removerMissao } = useMissoes();

  const missao = missoes.find((m) => m.id === Number(id));

  const [valores, setValores] = useState<Record<CamposTelemetria, string>>({
    temperatura: "",
    energia: "",
    sinal: "",
    altitude: "",
  });
  const [erros, setErros] = useState<Partial<Record<CamposTelemetria, string>>>({});

  useEffect(() => {
    if (missao) {
      setValores({
        temperatura: String(missao.telemetria.temperatura),
        energia: String(missao.telemetria.energia),
        sinal: String(missao.telemetria.sinal),
        altitude: String(missao.telemetria.altitude),
      });
    }
  }, [missao?.id]);

  if (!missao) {
    return (
      <View style={[styles.container, { justifyContent: "center" }]}>
        <Text style={styles.vazio}>Missão não encontrada.</Text>
      </View>
    );
  }

  const parametros = avaliarTelemetria(missao.telemetria);

  function validar(): boolean {
    const novosErros: Partial<Record<CamposTelemetria, string>> = {};

    CAMPOS.forEach(({ chave, rotulo }) => {
      const texto = valores[chave].trim();
      const numero = Number(texto);

      if (!texto) {
        novosErros[chave] = `${rotulo} é obrigatório.`;
      } else if (Number.isNaN(numero)) {
        novosErros[chave] = `${rotulo} deve ser um número.`;
      } else if (chave === "energia" || chave === "sinal") {
        if (numero < 0 || numero > 100) {
          novosErros[chave] = `${rotulo} deve estar entre 0 e 100%.`;
        }
      } else if (chave === "altitude" && numero < 0) {
        novosErros[chave] = "Altitude não pode ser negativa.";
      }
    });

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  }

  async function atualizar() {
    if (!validar() || !missao) return;

    const novaTelemetria: Telemetria = {
      temperatura: Number(valores.temperatura),
      energia: Number(valores.energia),
      sinal: Number(valores.sinal),
      altitude: Number(valores.altitude),
    };

    await atualizarTelemetria(missao.id, novaTelemetria);

    const criticos = avaliarTelemetria(novaTelemetria).filter(
      (p) => p.nivel === "critico"
    );

    if (criticos.length > 0) {
      Alert.alert(
        "⚠ Alerta de telemetria",
        "Parâmetros em estado crítico:\n\n" +
          criticos.map((c) => `• ${c.rotulo}: ${c.valor} ${c.unidade}`).join("\n")
      );
    } else {
      Alert.alert("Telemetria atualizada", "Todos os parâmetros estão nominais.");
    }
  }

  function confirmarRemocao() {
    Alert.alert("Remover missão", `Deseja remover "${missao!.nome}"?`, [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Remover",
        style: "destructive",
        onPress: async () => {
          await removerMissao(missao!.id);
          router.back();
        },
      },
    ]);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <View style={styles.header}>
        <Text style={styles.titulo}>{missao.nome}</Text>
        <Text style={styles.subtitulo}>
          {missao.tripulacao} tripulante(s) · início em{" "}
          {missao.inicio.toLocaleDateString("pt-BR")}
        </Text>
      </View>

      <Text style={styles.secaoTitulo}>Telemetria atual</Text>
      {parametros.map((p) => (
        <ParametroCard key={p.chave} parametro={p} />
      ))}

      <Text style={styles.secaoTitulo}>Atualizar leituras</Text>
      {CAMPOS.map(({ chave, rotulo, unidade }) => (
        <View key={chave}>
          <Text style={styles.label}>
            {rotulo} ({unidade})
          </Text>
          <TextInput
            style={styles.input}
            value={valores[chave]}
            onChangeText={(t) => setValores({ ...valores, [chave]: t })}
            keyboardType="numeric"
            placeholderTextColor={cores.textoSecundario}
          />
          {erros[chave] && <Text style={styles.erro}>{erros[chave]}</Text>}
        </View>
      ))}

      <View style={{ gap: 10, marginTop: 24 }}>
        <Botao titulo="Salvar telemetria" onPress={atualizar} />
        <Botao titulo="Remover missão" variante="perigo" onPress={confirmarRemocao} />
      </View>
    </ScrollView>
  );
}
