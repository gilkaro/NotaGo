import { Feather } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function ScannerScreen() {
  const router = useRouter();

  const [permission, requestPermission] = useCameraPermissions();
  const [scaneando, setScaneando] = useState(true);

  // Enquanto verifica a permissão da câmera
  if (!permission) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#5716D9" />
      </View>
    );
  }

  // Caso ainda não tenha permissão
  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.permissionContainer}>
        <StatusBar barStyle="light-content" />

        <View style={styles.permissionContent}>
          <Feather name="camera" size={70} color="#5716D9" />

          <Text style={styles.permissionTitle}>Acesso à câmera</Text>

          <Text style={styles.permissionText}>
            Precisamos acessar sua câmera para ler o código de barras do
            produto.
          </Text>

          <TouchableOpacity
            style={styles.permissionButton}
            onPress={requestPermission}
          >
            <Text style={styles.permissionButtonText}>PERMITIR CÂMERA</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => router.back()}
          >
            <Text style={styles.cancelButtonText}>CANCELAR</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Quando o código de barras for encontrado
  const handleBarcodeScanned = ({ data }: { data: string }) => {
    if (!scaneando) return;

    setScaneando(false);

    console.log("Código lido:", data);

    // Volta para a tela de produtos
    // enviando o código de barras
    router.replace({
      pathname: "/tabs/home",
      params: {
        codigoBarras: data,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* CÂMERA */}
      <CameraView
        style={StyleSheet.absoluteFill}
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes: ["ean13", "ean8", "upc_a", "upc_e", "code128"],
        }}
        onBarcodeScanned={scaneando ? handleBarcodeScanned : undefined}
      />

      {/* SOBREPOSIÇÃO DA INTERFACE */}
      <View style={styles.overlay}>
        {/* HEADER */}
        <View style={styles.topOverlay}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Feather name="chevron-left" size={30} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.title}>Ler código de barras</Text>

          <View style={{ width: 40 }} />
        </View>

        {/* ÁREA DO SCANNER */}
        <View style={styles.scannerArea}>
          <View style={styles.scannerBox}>
            {/* CANTO SUPERIOR ESQUERDO */}
            <View style={[styles.corner, styles.topLeft]} />

            {/* CANTO SUPERIOR DIREITO */}
            <View style={[styles.corner, styles.topRight]} />

            {/* CANTO INFERIOR ESQUERDO */}
            <View style={[styles.corner, styles.bottomLeft]} />

            {/* CANTO INFERIOR DIREITO */}
            <View style={[styles.corner, styles.bottomRight]} />

            {/* LINHA DO SCANNER */}
            <View style={styles.scanLine} />
          </View>

          <Text style={styles.instruction}>
            Posicione o código de barras dentro da área
          </Text>
        </View>

        {/* RODAPÉ */}
        <View style={styles.bottomOverlay}>
          <Text style={styles.bottomText}>
            Aponte a câmera para o código de barras do produto
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F6F2FD",
  },

  /* PERMISSÃO */

  permissionContainer: {
    flex: 1,
    backgroundColor: "#F6F2FD",
  },

  permissionContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },

  permissionTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#160833",
    marginTop: 20,
  },

  permissionText: {
    textAlign: "center",
    fontSize: 15,
    color: "#555",
    marginTop: 12,
    lineHeight: 22,
  },

  permissionButton: {
    width: "100%",
    backgroundColor: "#5716D9",
    paddingVertical: 16,
    borderRadius: 14,
    marginTop: 30,
    alignItems: "center",
  },

  permissionButtonText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 14,
  },

  cancelButton: {
    marginTop: 16,
    paddingVertical: 12,
  },

  cancelButtonText: {
    color: "#5716D9",
    fontWeight: "700",
  },

  /* INTERFACE SOBRE A CÂMERA */

  overlay: {
    flex: 1,
    backgroundColor: "transparent",
  },

  topOverlay: {
    height: 100,
    backgroundColor: "rgba(0,0,0,0.65)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
  },

  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "800",
  },

  /* SCANNER */

  scannerArea: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  scannerBox: {
    width: "85%",
    height: 180,
    position: "relative",
  },

  corner: {
    position: "absolute",
    width: 30,
    height: 30,
    borderColor: "#fff",
  },

  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
  },

  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
  },

  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
  },

  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
  },

  scanLine: {
    position: "absolute",
    top: "50%",
    left: 10,
    right: 10,
    height: 2,
    backgroundColor: "#5716D9",
  },

  instruction: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 25,
    textAlign: "center",
    paddingHorizontal: 20,
  },

  /* RODAPÉ */

  bottomOverlay: {
    minHeight: 120,
    backgroundColor: "rgba(0,0,0,0.65)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },

  bottomText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 14,
  },
});
