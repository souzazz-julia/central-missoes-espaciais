# Integrantes

| Nome completo | RM |
|---------------|-----|
| Julia Lopes de Souza | 566557 |
| Claus Ferreira Moreira |565503 |

**Turma:** 2CCPX

<!-- ============================================================ -->

---

# Central de Monitoramento de Missões Espaciais

App mobile em **React Native + Expo** que simula a central de controle de uma
operação espacial. Permite cadastrar missões, monitorar a telemetria de cada
uma (sensores, energia, comunicação e estabilidade orbital) e receber alertas
automáticos quando algum parâmetro sai da faixa segura.

## Funcionalidades

- **Dashboard** com a lista de missões, resumo de telemetria e painel de alertas
  consolidado.
- **Alertas automáticos:** cada parâmetro tem uma faixa segura; ao salvar uma
  leitura fora dela, a missão é marcada como crítica e um alerta é exibido.
- **Formulários com validação:** criação de missão e atualização de telemetria,
  com checagem de campos obrigatórios, formato numérico e limites.
- **Navegação entre telas** com Expo Router.
- **Persistência local** das missões e configurações com AsyncStorage.
- **Estado global** compartilhado entre as telas via Context API.

## Como executar

```bash
npm install
npx expo start
```

Abra no Expo Go (lendo o QR Code) ou em um emulador Android/iOS.

## Estrutura do projeto

```
app/                      # Rotas (Expo Router)
  _layout.tsx             # Layout raiz: Provider do Context + Stack
  index.tsx               # Dashboard
  nova-missao.tsx         # Formulário de criação de missão
  telemetria/[id].tsx     # Detalhe + formulário de atualização de telemetria
  config.tsx              # Configurações do operador
src/
  components/             # Botao, MissaoCard, ParametroCard
  context/                # MissaoContext (estado global)
  interfaces/             # Missao
  types/                  # Telemetria, StatusMissao
  services/               # storage.ts (AsyncStorage), alertas.ts (regras)
  styles/                 # tema.ts (paleta e estilos compartilhados)
```

## Decisões de projeto

**Expo Router em vez de React Navigation.** O material de aula usa React
Navigation, mas o enunciado exige explicitamente Expo Router. Optamos por seguir
o enunciado. O conceito é o mesmo (navegação em pilha entre telas); a diferença é
que cada tela passa a ser um arquivo dentro da pasta `app/`, e a navegação é
feita com `router.push("/rota")` em vez de `navigation.navigate("Tela")`.

**Telemetria atualizada por formulário.** Como o app é uma simulação, os valores
dos sensores são inseridos e atualizados manualmente pelo operador, em vez de
variarem sozinhos. Essa escolha mantém o projeto dentro do que foi visto em aula
(CRUD por formulário + AsyncStorage) e atende diretamente o requisito de
"formulários para entrada e atualização de dados".

**Service layer e separação de responsabilidades.** Seguindo o padrão visto em
aula, toda a comunicação com o AsyncStorage fica centralizada em
`services/storage.ts`, com as chaves reunidas numa constante `KEYS` e tratamento
de erro com `try/catch`. As regras de alerta ficam isoladas em
`services/alertas.ts`, o que mantém os componentes focados apenas na interface.

**Reconversão de datas.** O campo `inicio` da missão é um objeto `Date`. Como
`Date` não é serializável diretamente em JSON, ele é convertido para string ao
salvar e reconvertido com `new Date(...)` ao carregar do AsyncStorage.

## Faixas de alerta

| Parâmetro | Faixa segura |
|-----------|--------------|
| Temperatura | -40 °C a 60 °C |
| Energia | 20% a 100% |
| Comunicação | 30% a 100% |
| Estabilidade orbital (altitude) | 300 km a 600 km |

Valores fora dessas faixas disparam alerta automático.
