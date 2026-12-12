import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";

type ButtonProps = TouchableOpacityProps & {
  label: string;
};

export function Button({ label, onPress, ...rest }: ButtonProps) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress} // 👈 importante
      activeOpacity={0.7} // 👈 efeito ao clicar
      {...rest}
    >
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 48,
    backgroundColor: "#5716d9",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    
  },
  label: {
    color: "#FFFFFF",
    fontFamily: "Poppins_600SemiBold",
    fontSize: 16,
    fontWeight: "600",
  },
});