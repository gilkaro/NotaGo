import {
  MaterialCommunityIcons
} from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Button } from "../../components/button";
import { Input } from "../../components/input";

import {
  buscarDanfeEmCache,
  consultarNota,
  obterDanfe,
  salvarDanfeEmCache,
  type ResultadoConsultaNota,
} from "../../services/notas";





function Home() {
  const router = useRouter();
  const { codigoBarras } = useLocalSearchParams();

  const [chave, setChave] = useState(typeof codigoBarras === "string" ? codigoBarras : "");
  const [carregando, setCarregando] = useState(false);
  const [baixandoPdf, setBaixandoPdf] = useState(false);
  const [erro, setErro] = useState("");
  const [resultado, setResultado] = useState<ResultadoConsultaNota | null>(null);
  const [chaveResultado, setChaveResultado] = useState("");
  async function buscarNota() {
    const chaveLimpa = chave.trim();
    setResultado(null);
    setErro("");


    

    if (!/^\d{44}$/.test(chaveLimpa)) {
      setErro("Informe uma chave de acesso com exatamente 44 números.");
      return;
    }

    setCarregando(true);

    try {
      const pdfEmCache = await buscarDanfeEmCache(chaveLimpa);

      if (pdfEmCache) {
        setChaveResultado(chaveLimpa);
        setResultado({
          status: 200,
          dados: "DANFE já disponível no dispositivo.",
        });
        return;
      }

      const consulta = await consultarNota(chaveLimpa);
      setChaveResultado(chaveLimpa);

      if (consulta.documento) {
        try {
          await salvarDanfeEmCache(chaveLimpa, consulta.documento);
          setResultado({
            ...consulta,
            dados: "DANFE disponível para visualização.",
            documento: undefined,
          });
        } catch (error) {
          setResultado(consulta);
          const detalhe =
            error instanceof Error ? ` ${error.message}` : "";
          setErro(
            `Consulta concluída, mas não foi possível guardar o DANFE no dispositivo.${detalhe}`,
          );
        }
      } else {
        setResultado(consulta);
      }
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Não foi possível consultar a nota fiscal.",
      );
    } finally {
      setCarregando(false);
    }
  }

  async function visualizarNota() {
    if (Platform.OS === "web") {
      setErro("A visualização do DANFE está disponível no aplicativo Android ou iOS.");
      return;
    }

    if (!resultado || !chaveResultado) {
      return;
    }

    setErro("");
    setBaixandoPdf(true);

    try {
      const arquivo = await obterDanfe(chaveResultado, resultado.documento);
      if (!(await arquivo.canPreview({ mimeType: "application/pdf" }))) {
        throw new Error(
          "Não há um visualizador de PDF disponível neste dispositivo.",
        );
      }

      await arquivo.preview({
        title: "DANFE",
        mimeType: "application/pdf",
      });
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Não foi possível abrir o DANFE. Tente novamente.",
      );
    } finally {
      setBaixandoPdf(false);
    }
  }

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>NotaGo</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.searchCard}>
          <Text style={styles.cardTitle}>Consulte seu documento</Text>
          <Text style={styles.subtitle}>Informe a chave de acesso da NF-e ou CT-e.</Text>
          <View style={styles.inputContainer}>
          <Input
            placeholder="Chave de acesso da NF-e ou CT-e"
            style={styles.input}
            value={chave}
            onChangeText={(texto) => {
            setChave(texto);
            setResultado(null);
            setChaveResultado("");
            setErro("");

            }}
            keyboardType="numeric"
            maxLength={44}
            returnKeyType="search"
            onSubmitEditing={() => void buscarNota()}
            accessibilityLabel="Chave de acesso da nota fiscal"
          />
              

                <TouchableOpacity
            onPress={() => router.push("/scanner")}
            accessibilityLabel="Abrir scanner de código de barras"
          >
            <MaterialCommunityIcons
              name="barcode-scan"
              size={22}
              color="#1C1C1C"
            />
            </TouchableOpacity>

          </View>

         
            
         <Button
  label={
    carregando
      ? "Buscando..."
      : baixandoPdf
        ? "Preparando PDF..."
        : resultado
          ? "Visualizar NF"
          : "Buscar"
  }
  onPress={() => {
    if (resultado) {
      void visualizarNota();
    } else {
      void buscarNota();
    }
  }}
  disabled={carregando || baixandoPdf}
/>
          {erro ? (
            <Text style={styles.error} accessibilityRole="alert">
              {erro}
            </Text>
          ) : null}
          {resultado ? (
            <View style={styles.result}>
              <Text style={styles.resultTitle}>
                Nota disponível 
              </Text>

              {/* {resultado.documento ? (
                <Text style={styles.resultBody}>
                  DANFE disponível para visualização.
                </Text>
              ) : resultado.dados ? (
                <Text style={styles.resultBody} selectable>
                  {resultado.dados}
                </Text>
              ) : null} */}
            
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    height: 100,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 18,
    backgroundColor: "#4B20A8",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  title: {
    fontSize: 22,
    fontFamily: "Poppins_600SemiBold",
    color: "#FFFFFF",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  searchCard: {
    width: "100%",
    padding: 22,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    shadowColor: "#32166F",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    elevation: 4,
  },
  cardTitle: {
    marginBottom: 6,
    fontSize: 18,
    fontFamily: "Poppins_600SemiBold",
    color: "#2D1B4E",
  },
  subtitle: {
    marginBottom: 18,
    fontSize: 13,
    fontFamily: "Poppins_400Regular",
    color: "#756B86",
  },
  input: {
    color: "#2D1B4E",
    paddingHorizontal: 12,
    height: 44,
    width: "100%",
  },
  error: {
    marginTop: 12,
    color: "#B42318",
    fontSize: 13,
    fontFamily: "Poppins_400Regular",
  },
  result: {
    marginTop: 16,
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#F4F0FB",
  },
  resultTitle: {
    color: "#2D1B4E",
    fontSize: 14,
    fontFamily: "Poppins_600SemiBold",
    alignSelf: "center",
  },
  resultBody: {
    marginTop: 6,
    color: "#756B86",
    fontSize: 13,
    fontFamily: "Poppins_400Regular",
  },
  pdfButton: {
    marginTop: 12,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingRight: 35,
    height: 50,
    marginBottom: 15,
    gap: 5,
  },
});

export default Home;