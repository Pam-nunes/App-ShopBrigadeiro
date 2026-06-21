import { useState, useEffect } from "react";
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity } from "react-native";
import { collection, query, where, orderBy, onSnapshot } from "firebase/firestore";
import { auth, db } from "../services/firebaseConfig";
import { Header } from "../components/Header";
import { AdCard } from "../components/AdCard";
import { styles } from "../Styles";

export default function MyAdsScreen({ navigation }) {
  const [meusAnuncios, setMeusAnuncios] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const usuario = auth.currentUser;
    if (!usuario) {
      setCarregando(false);
      return;
    }

    const q = query(
      collection(db, "anuncios"),
      where("userId", "==", usuario.uid),
      orderBy("createdAt", "desc")
    );

    const cancelar = onSnapshot(q, (snapshot) => {
      const lista = [];
      snapshot.forEach((doc) => {
        lista.push({ id: doc.id, ...doc.data() });
      });
      setMeusAnuncios(lista);
      setCarregando(false);
    });

    return () => cancelar();
  }, []);

  if (carregando) {
    return (
      <View style={styles.centralizado}>
        <ActivityIndicator size="large" color="#5C2D0E" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header />
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.link}>← Voltar</Text>
      </TouchableOpacity>
      <Text style={[styles.titulo, { marginTop: 8 }]}>Meus Anúncios</Text>
      <FlatList
        data={meusAnuncios}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => <AdCard item={item} />}
        ListEmptyComponent={
          <Text style={styles.textoVazio}>Você ainda não tem anúncios.</Text>
        }
      />
    </View>
  );
}