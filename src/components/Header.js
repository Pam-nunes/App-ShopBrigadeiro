import { View, Text, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { styles } from "../Styles";

export function Header() {
  const navigation = useNavigation();

  return (
    <View style={styles.cabecalho}>
      <View style={styles.cabecalhoEspacador} />
      <Text style={styles.cabecalhoLogo}> BrigadeiroShop </Text>
      <TouchableOpacity
        style={styles.cabecalhoBotaoPerfil}
        onPress={() => navigation.navigate("ProfileTab")}
      >
        <Text style={styles.cabecalhoIconePerfil}>👤</Text>
      </TouchableOpacity>
    </View>
  );
}