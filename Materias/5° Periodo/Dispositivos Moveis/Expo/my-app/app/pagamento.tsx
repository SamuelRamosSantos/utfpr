import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Carrinho() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🧾 Carrinho</Text>

      <Text>Produto X - R$ 10</Text>
      <Text>Produto Y - R$ 5</Text>

      <Text style={styles.total}>Total: R$ 15</Text>

      <TouchableOpacity style={styles.botao} onPress={() => router.push('/pagamento')}>
        <Text style={styles.botaoTexto}>Ir para Pagamento</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  titulo: { fontSize: 22 },
  total: { marginTop: 20, fontSize: 18 },
  botao: { backgroundColor: '#007bff', padding: 15, marginTop: 20 },
  botaoTexto: { color: '#fff', textAlign: 'center' }
});