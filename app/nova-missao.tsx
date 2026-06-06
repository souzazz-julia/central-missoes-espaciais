import { useState } from "react";
import { Text, View, ScrollView, TextInput, Alert } from "react-native";
import { useRouter } from "expo-router";
import { useMissoes } from "../src/context/MissaoContext";
import { Botao } from "../src/components/Botao";
import { StatusMissao } from "../src/types/statusMissao";
import { styles, cores } from "../src/styles/tema";

const STATUS_OPCOES: { valor: StatusMissao; rotulo: string }[] = [
  { valor: "planejada", rotulo: "Planejada" },
  { valor: "ativa", rotulo: "Ativa" },
  { valor: "encerrada", rotulo: "Encerrada" },
];

export default function NovaMissao() {
  const router = useRouter();
  const { adicionarMissao } = useMissoes();

  const [nome, setNome] = useState("");
  const [tripulacao, setTripulacao] = useState("");
  const [status, setStatus] = useState<StatusMissao>("planejada");
  const [erros, setErros] = useState<{ nome?: string; tripulacao?: string }>({});

  function validar(): boolean {
    const novosErros: { nome?: string; tripulacao?: string } = {};

    if (!nome.trim()) {
      novosErros.nome = "Informe o nome da missão.";
    } else if (nome.trim().length < 3) {
      novosErros.nome = "O nome deve ter ao menos 3 caracteres.";
    }

    const numTripulacao = Number(tripulacao);
    if (!tripulacao.trim()) {
      novosErros.tripulacao = "Informe a tripulação.";
    } else if (!Number.isInteger(numTripulacao) || numTripulacao < 0) {
      novosErros.tripulacao = "Use um número inteiro igual ou maior que zero.";
    } else if (numTripulacao > 20) {
      novosErros.tripulacao = "Limite máximo de 20 tripulantes.";
    }

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  }

  async function salvar() {
    if (!validar()) return;

    await adicionarMissao({
      nome: nome.trim(),
      tripulacao: Number(tripulacao),
      status,
      inicio: new Date(),
      // Telemetria inicial dentro das faixas seguras.
      telemetria: { temperatura: 20, energia: 100, sinal: 100, altitude: 400 },
    });

    Alert.alert("Sucesso", "Missão criada com sucesso!", [
      { text: "Criar outra missão", onPress: limparCampos },
      { text: "Voltar ao início", onPress: () => router.back() },
    ]);
  }

  function limparCampos() {
    setNome("");
    setTripulacao("");
    setStatus("planejada");
    setErros({});
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <Text style={styles.label}>Nome da missão *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex.: Órbita Kepler"
        placeholderTextColor={cores.textoSecundario}
        value={nome}
        onChangeText={setNome}
      />
      {erros.nome && <Text style={styles.erro}>{erros.nome}</Text>}

      <Text style={styles.label}>Tripulação *</Text>
      <TextInput
        style={styles.input}
        placeholder="Número de tripulantes (0 a 20)"
        placeholderTextColor={cores.textoSecundario}
        value={tripulacao}
        onChangeText={setTripulacao}
        keyboardType="numeric"
      />
      {erros.tripulacao && <Text style={styles.erro}>{erros.tripulacao}</Text>}

      <Text style={styles.label}>Status</Text>
      <View style={{ gap: 8, marginTop: 4 }}>
        {STATUS_OPCOES.map((opcao) => (
          <Botao
            key={opcao.valor}
            titulo={opcao.rotulo}
            variante={status === opcao.valor ? "primario" : "secundario"}
            onPress={() => setStatus(opcao.valor)}
          />
        ))}
      </View>

      <View style={{ marginTop: 24 }}>
        <Botao titulo="Criar missão" onPress={salvar} />
      </View>
    </ScrollView>
  );
}
