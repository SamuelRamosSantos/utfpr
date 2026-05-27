import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from 'react-native';

export default function HomeScreen() {
  const [carrinho, setCarrinho] = useState([]);

  const produtos = [
    { id: '1', nome: 'Coca-Cola', preco: 5 },
    { id: '2', nome: 'Salgado', preco: 7 },
    { id: '3', nome: 'Chocolate', preco: 4 },
  ];

  function adicionarProduto(produto) {
    setCarrinho([...carrinho, produto]);
  }

  function calcularTotal() {
    return carrinho.reduce((total, item) => total + item.preco, 0);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>💳 PDV - Caixa</Text>

      <Text style={styles.subtitulo}>Produtos</Text>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.preco}>R$ {item.preco}</Text>

            <TouchableOpacity
              style={styles.botao}
              onPress={() => adicionarProduto(item)}
            >
              <Text style={styles.botaoTexto}>Adicionar</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Text style={styles.subtitulo}>Carrinho</Text>

      {carrinho.map((item, index) => (
        <Text key={index} style={styles.itemCarrinho}>
          {item.nome} - R$ {item.preco}
        </Text>
      ))}

      <Text style={styles.total}>
        Total: R$ {calcularTotal()}
      </Text>

      <TouchableOpacity
        style={styles.botaoFinalizar}
        onPress={() => alert('Compra finalizada!')}
      >
        <Text style={styles.botaoTexto}>Finalizar Compra</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitulo: {
    fontSize: 18,
    marginTop: 15,
    marginBottom: 5,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },
  nome: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  preco: {
    marginBottom: 10,
  },
  botao: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoFinalizar: {
    backgroundColor: '#28a745',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
  },
  itemCarrinho: {
    fontSize: 14,
  },
  total: {
    marginTop: 15,
    fontSize: 20,
    fontWeight: 'bold',
  },
});