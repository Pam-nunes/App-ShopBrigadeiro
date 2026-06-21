import { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../services/firebaseConfig";
import { AuthServico } from "../services/AuthServico";
import { Header } from "../components/Header";
import { styles } from "../Styles";

export default function ProfileScreen({ navigation }) {
  const [usuario, setUsuario] = useState(null);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  useEffect(() => {
    const cancelar = onAuthStateChanged(auth, (usuarioAtual) => {
      setUsuario(usuarioAtual);
    });
    return () => cancelar();
  }, []);

  async function handleLogin() {
    if (!email || !senha) {
      Alert.alert("Erro", "Preencha todos os campos.");
      return;
    }
    try {
      await AuthServico.login(email, senha);
      setEmail("");
      setSenha("");
    } catch (error) {
      Alert.alert("Erro ao entrar", "Verifique suas credenciais.");
    }
  }

  async function handleLogout() {
    try {
      await AuthServico.logout();
    } catch (error) {
      Alert.alert("Erro", "Não foi possível sair.");
    }
  }

  if (!usuario) {
    return (
      <View style={styles.container}>
        <Header />
        <View style={{ padding: 20, flex: 1, justifyContent: "center" }}>
          <Text style={styles.titulo}>Acessar Conta</Text>
          <Text style={styles.label}>E-mail:</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu e-mail"
            placeholderTextColor="gray"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Text style={styles.label}>Senha:</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            placeholderTextColor="gray"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
          />
          <TouchableOpacity style={styles.botao} onPress={handleLogin}>
            <Text style={styles.textoBotao}>Entrar</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate("Register")}>
            <Text style={styles.link}>Não possui conta? Cadastre-se</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header />
      <View style={{ padding: 20 }}>
        <Text style={styles.titulo}>Perfil</Text>
        <View style={styles.perfilInfo}>
          <Text style={styles.perfilLabel}>Usuário conectado:</Text>
          <Text style={styles.perfilEmail}>{usuario.email}</Text>
        </View>
        <TouchableOpacity
          style={styles.botao}
          onPress={() => navigation.navigate("CreateAd")}
        >
          <Text style={styles.textoBotao}>Anunciar novo item</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.botaoSecundario}
          onPress={() => navigation.navigate("MyAds")}
        >
          <Text style={styles.textoBotao}>Ver meus anúncios</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.botaoContorno} onPress={handleLogout}>
          <Text style={styles.textoBotaoContorno}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}