import { Poppins_400Regular, Poppins_600SemiBold, useFonts } from '@expo-google-fonts/poppins';
import { useRouter } from 'expo-router';
import { Eye, LockKeyhole, Mail } from 'lucide-react-native';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../components/button';
import { Input } from '../components/input';

export default function Login() {
  const router = useRouter();
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
  });

  if (!fontsLoaded) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Carregando...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View>
        <Image source={require('../../assets/images/icon.jpeg')} style={styles.logo} />
      </View>

      <View style={styles.login}>
        <Text style={styles.title}>Entre com sua conta</Text>

        <View style={styles.inputContainer}>
          <Mail size={24} color="#5716d9" />
          <Input placeholder="Email" style={styles.input} />
        </View>

        <View style={styles.inputContainer}>
          <LockKeyhole size={24} color="#5716D9" />
          <Input placeholder="Senha" secureTextEntry style={styles.input} />
          <Eye size={24} color="#878788" />
        </View>

        <Button label="Entrar" onPress={() => router.replace('/tabs/home')} />

        <View style={styles.registerRow}>
          <Text style={styles.registerText}>Não tem uma conta?</Text>
          <TouchableOpacity onPress={() => {}} activeOpacity={0.7}>
            <Text style={styles.registerLink}>Cadastre-se</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.googleButton} onPress={() => {}} activeOpacity={0.8}>
          <View style={styles.googleIconContainer}>
            <Text style={styles.googleIcon}>G</Text>
          </View>
          <Text style={styles.googleButtonText}>Entrar com Google</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },

  login: {
    width: '90%',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 50,
    marginBottom: 15,
    gap: 10,
  },

  input: {
    flex: 1,
    height: '100%',
  },

  title: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    marginBottom: 20,
    alignSelf: 'center',
  },

  registerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 14,
    gap: 4,
  },

  registerText: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#333',
  },

  registerLink: {
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: '#5716d9',
  },

  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d9d9d9',
    backgroundColor: '#fff',
    gap: 10,
  },

  googleIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#4285F4',
  },

  googleIcon: {
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: '#EA4335',
  },

  googleButtonText: {
    fontSize: 15,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1f1f1f',
  },

  loadingText: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },

  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
    borderRadius: 25,
  },
});
