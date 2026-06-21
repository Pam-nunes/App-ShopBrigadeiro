import { useState, useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity, ScrollView } from "react-native";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "../services/firebaseConfig";
import { Header } from "../components/Header";
import { AdCard } from "../components/AdCard";
import { styles } from "../Styles";

export default function HomeScreen() {
  const [anuncios, setAnuncios] = useState([]);
  const [vendedores, setVendedores] = useState(["Todos"]);
  const [vendedorSelecionado, setVendedorSelecionado] = useState("Todos");

  useEffect(() => {
    const q = query(collection(db, "anuncios"), orderBy("createdAt", "desc"));

    const cancelar = onSnapshot(q, (snapshot) => {
      const lista = [];
      const emails = new Set();

      snapshot.forEach((doc) => {
        const dados = { id: doc.id, ...doc.data() };
        lista.push(dados);
        if (dados.userEmail) {
          emails.add(dados.userEmail);
        }
      });

      setAnuncios(lista);
      setVendedores(["Todos", ...emails]);
    });

    return () => cancelar();
  }, []);

  const anunciosFiltrados =
    vendedorSelecionado === "Todos"
      ? anuncios
      : anuncios.filter((item) => item.userEmail === vendedorSelecionado);

  return (
    <View style={styles.container}>
      <Header />

      <View style={styles.filtroContainer}>
        <Text style={styles.filtroTitulo}>Filtrar por vendedor:</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtroScroll}
        >
          {vendedores.map((vendedor) => (
            <TouchableOpacity
              key={vendedor}
              style={[
                styles.filtroItem,
                vendedorSelecionado === vendedor && styles.filtroItemAtivo,
              ]}
              onPress={() => setVendedorSelecionado(vendedor)}
            >
              <Text
                style={[
                  styles.filtroTexto,
                  vendedorSelecionado === vendedor && styles.filtroTextoAtivo,
                ]}
              >
                {vendedor}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={anunciosFiltrados}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => <AdCard item={item} />}
        ListEmptyComponent={
          <Text style={styles.textoVazio}>Nenhum anúncio encontrado</Text>
        }
      />
    </View>
  );
}