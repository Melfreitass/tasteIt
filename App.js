import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.divNav}>
          <View style={styles.navegar}>
          <MaterialIcons name="home-filled" size={24} color="black" />
        </View>

        <View style={styles.navegar}>
          <MaterialIcons name="keyboard-arrow-down" size={24} color="black" />
          <Text style={styles.textoHeader}>Suas Receitas</Text>
        </View>

        <View style={styles.navegar}>
          <MaterialIcons name="search" size={24} color="black" />
          <Text style={styles.textoHeader}>Pesquisar</Text>
        </View>
        </View>
  
        <View style={styles.navegar}>
          <Image 
          source={require("./assets/logo.png")}
          style={{width: 120, height: 120}}>
          </Image>
        </View>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e7d7c1",
    alignItems: "center",
    justifyContent: "baseline",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 50,
    width: "100%",
    height: 60,
    gap: 12,
    padding: 15,
  },
  divNav: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18, 
  },
  navegar: {
    flexDirection: "row",
    alignItems: "center",
  },
  textoHeader: {
    color: "#733C41",
    fontSize: 15
  },
});
