import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../services/firebaseConfig";
import { Header } from "../components/Header";
import { styles } from "../Styles";

export default function CreateAdScreen({ navigation }) {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");

  async function salvarAnuncio() {
    if (!titulo || !descricao || !preco) {
      Alert.alert("Aviso", "Preencha todos os campos.");
      return;
    }
    try {
      const usuario = auth.currentUser;
      if (!usuario) return;

      await addDoc(collection(db, "anuncios"), {
        titulo,
        descricao,
        preco: parseFloat(preco.replace(",", ".")),
        userId: usuario.uid,
        userEmail: usuario.email,
        createdAt: serverTimestamp(),
      });

      Alert.alert("Sucesso", "Anúncio publicado com sucesso!");
      navigation.goBack();
    } catch (error) {
      Alert.alert("Erro", "Não foi possível salvar o anúncio.");
    }
  }

  return (
    <View style={styles.container}>
      <Header />
      <View style={{ padding: 20 }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.link}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.titulo}>Novo Anúncio</Text>
        <Text style={styles.label}>Título:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Brigadeiro Gourmet"
          placeholderTextColor="gray"
          value={titulo}
          onChangeText={setTitulo}
        />
        <Text style={styles.label}>Descrição:</Text>
        <TextInput
          style={styles.inputArea}
          placeholder="Descreva o produto, sabores, quantidade..."
          placeholderTextColor="gray"
          value={descricao}
          onChangeText={setDescricao}
          multiline
        />
        <Text style={styles.label}>Preço (R$):</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 4,50"
          placeholderTextColor="gray"
          value={preco}
          onChangeText={setPreco}
          keyboardType="numeric"
        />
        <TouchableOpacity style={styles.botao} onPress={salvarAnuncio}>
          <Text style={styles.textoBotao}>Publicar Anúncio</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.botaoContorno}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.textoBotaoContorno}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}