import React from "react";
import { ScrollView, StyleSheet, Text, View, ImageBackground } from "react-native";
import { useNavigation } from "@react-navigation/native";

import BoutonContinuer from "../../components/onboarding/BoutonContinuer";

export default function WelcomeScreen() {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={require("../../assets/welcome/fond_accueil.png")}
      style={styles.container}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.zoneTexte}>
          <Text style={styles.titre}>Bienvenue chez Fifi !</Text>
          <Text style={styles.sousTitre}>
            Bienvenue dans mon petit panier qui deviendra le tien 🧺.
          </Text>
          <Text style={styles.sousTitre}>
            Dépose-y ce que tu veux pour t'alléger, je m'en occupe 🥰
          </Text>
        </View>

        <View style={styles.boutonConteneur}>
          <BoutonContinuer onPress={() => navigation.navigate("Intro" as never)} />
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 36,
  },
  zoneTexte: {
    alignItems: "center",
  },
  titre: {
    textAlign: "center",
    fontSize: 28,
    color: "#4B4036",
    fontWeight: "600",
    marginBottom: 18,
  },
  sousTitre: {
    fontSize: 15,
    color: "#3D2F26",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 8,
  },
  boutonConteneur: {
    alignItems: "center",
  },
});
