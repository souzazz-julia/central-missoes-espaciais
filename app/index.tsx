import { Text, View, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { useMissoes } from "../src/context/MissaoContext";
import { alertasCriticos } from "../src/services/alertas";
import { MissaoCard } from "../src/components/MissaoCard";
import { Botao } from "../src/components/Botao";
import { styles, cores } from "../src/styles/tema";

export default function Dashboard() {
  const router = useRouter();
  const { missoes, config, carregando } = useMissoes();

  const totalAlertas = missoes.reduce(
    (soma, m) => soma + alertasCriticos(m.telemetria).length,
    0
  );
  const missoesAtivas = missoes.filter((m) => m.status === "ativa").length;

  if (carregando) {
    return (
      <View style={[styles.container, { justifyContent: "center" }]}>
        <Text style={styles.vazio}>Carregando dados da central...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Olá, {config.operador}</Text>
        <Text style={styles.subtitulo}>
          {missoes.length} missão(ões) · {missoesAtivas} ativa(s)
        </Text>
      </View>

      <View
        style={[
          styles.card,
          {
            borderColor: totalAlertas > 0 ? cores.critico : cores.normal,
            borderLeftWidth: 4,
            borderLeftColor: totalAlertas > 0 ? cores.critico : cores.normal,
          },
        ]}
      >
        <Text style={styles.cardTitulo}>
          {totalAlertas > 0
            ? `${totalAlertas} parâmetro(s) em estado crítico`
            : "Todos os parâmetros nominais"}
        </Text>
        <Text style={styles.subtitulo}>
          {totalAlertas > 0
            ? "Verifique a telemetria das missões destacadas em vermelho."
            : "Nenhum alerta ativo no momento."}
        </Text>
      </View>

      <Text style={styles.secaoTitulo}>Missões</Text>

      {missoes.length === 0 ? (
        <Text style={styles.vazio}>
          Nenhuma missão cadastrada ainda.{"\n"}Crie a primeira missão para
          iniciar o monitoramento.
        </Text>
      ) : (
        missoes.map((missao) => (
          <MissaoCard
            key={missao.id}
            missao={missao}
            onPress={() => router.push(`/telemetria/${missao.id}`)}
          />
        ))
      )}

      <View style={{ gap: 10, marginTop: 16 }}>
        <Botao titulo="+ Nova missão" onPress={() => router.push("/nova-missao")} />
        <Botao
          titulo="Configurações"
          variante="secundario"
          onPress={() => router.push("/config")}
        />
      </View>
    </ScrollView>
  );
}
