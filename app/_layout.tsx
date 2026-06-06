import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { MissaoProvider } from "../src/context/MissaoContext";
import { cores } from "../src/styles/tema";

export default function RootLayout() {
  return (
    <MissaoProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: cores.superficie },
          headerTintColor: cores.texto,
          headerTitleStyle: { fontWeight: "bold" },
          contentStyle: { backgroundColor: cores.fundo },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Central de Missões" }} />
        <Stack.Screen name="nova-missao" options={{ title: "Nova Missão" }} />
        <Stack.Screen name="telemetria/[id]" options={{ title: "Telemetria" }} />
        <Stack.Screen name="config" options={{ title: "Configurações" }} />
      </Stack>
    </MissaoProvider>
  );
}
