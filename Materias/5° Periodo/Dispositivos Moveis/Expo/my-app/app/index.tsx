import { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function HomeScreen() {
  const [carrinho, setCarrinho] = useState([]);

  const produtos = [
    { id: '1', nome: 'Coca-Cola', preco: 5 },
    { id: '2', nome: 'Salgado', preco: 7 },
    { id: '3', nome: 'Chocolate', preco: 4 },
    { id: '4', nome: 'Água', preco: 3 },
    { id: '5', nome: 'Suco', preco: 6 },
    { id: '6', nome: 'Biscoito', preco: 2 },
  ];


  function total() {
  }

  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.titulo}>💳 PDV Caixa</Text>
        <MaterialIcons name="person" size={28} color="#333" />
      </View>

      {/* PRODUTOS */}
      <FlatList
        data={produtos}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
          >
            <MaterialIcons name="fastfood" size={40} color="#007bff" />
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.preco}>R$ {item.preco}</Text>
          </TouchableOpacity>
        )}
      />

      {/* CARRINHO FIXO */}
      <View style={styles.carrinho}>
        <View>
          <Text style={styles.itens}>
            {carrinho.length} itens
          </Text>
          <Text style={styles.total}>
          </Text>
        </View>

        <TouchableOpacity style={styles.botao}>
          <Text style={styles.botaoTexto}>Finalizar</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },

  header: {
    padding: 20,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 4,
  },

  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  card: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 8,
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 3,
  },

  nome: {
    marginTop: 10,
    fontWeight: 'bold',
  },

  preco: {
    color: '#666',
  },

  carrinho: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#fff',
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 10,
  },

  itens: {
    color: '#666',
  },

  total: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  botao: {
    backgroundColor: '#28a745',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },

  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
  },
});