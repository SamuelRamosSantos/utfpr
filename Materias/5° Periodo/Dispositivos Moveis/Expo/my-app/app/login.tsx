import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Login() {
  const [user, setUser] = useState('');
  const [senha, setSenha] = useState('');
  const router = useRouter();

  function entrar() {
    if (user === 'admin' && senha === '123') {
      router.push('/');
    } else {
      alert('Login inválido');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🔐 Login PDV</Text>

      <TextInput placeholder="Usuário" style={styles.input} onChangeText={setUser} />
      <TextInput placeholder="Senha" secureTextEntry style={styles.input} onChangeText={setSenha} />

      <TouchableOpacity style={styles.botao} onPress={entrar}>
        <Text style={styles.botaoTexto}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  titulo: { fontSize: 24, marginBottom: 20 },
  input: { backgroundColor: '#eee', padding: 10, marginBottom: 10 },
  botao: { backgroundColor: '#007bff', padding: 15, alignItems: 'center' },
  botaoTexto: { color: '#fff' }
});