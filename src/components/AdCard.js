import { View, Text, TouchableOpacity, Alert } from "react-native";
import { styles } from "../Styles";

export function AdCard({ item }) {

  function handleComprar() {
    Alert.alert("Aviso", "Tente novamente mais tarde.");
  }

  function formatarData(timestamp) {
    if (!timestamp) return "";
    const data = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return (
      data.toLocaleDateString("pt-BR") +
      " às " +
      data.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.cardTopo}>
        <Text style={styles.cardTitulo}>{item.titulo}</Text>
        <Text style={styles.cardPreco}>
          R$ {parseFloat(item.preco).toFixed(2)}
        </Text>
      </View>
      <Text style={styles.cardVendedor}>Por: {item.userEmail}</Text>
      <Text style={styles.cardData}>{formatarData(item.createdAt)}</Text>
      <Text style={styles.cardDescricao} numberOfLines={3}>
        {item.descricao}
      </Text>
      <TouchableOpacity style={styles.cardBotaoComprar} onPress={handleComprar}>
        <Text style={styles.textoBotao}>Comprar</Text>
      </TouchableOpacity>
    </View>
  );
}