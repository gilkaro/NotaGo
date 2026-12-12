import { StyleSheet, TextInput, TextInputProps } from "react-native";

export function Input({ ...rest }: TextInputProps) {
  return (
    <TextInput
      style={styles.input}
      {...rest}
      placeholderTextColor="#999"
    />
  );
}

const styles = StyleSheet.create({
  input: {
    width: "100%",
    height: 44,
    borderWidth: 1,
    borderColor: "#DCDCDC",
    borderRadius: 8,
    fontFamily: "Poppins_400Regular",
    fontSize: 16,
    paddingLeft: 12,
    backgroundColor: "#ffffff",
    marginBottom: 10,
  },
});
