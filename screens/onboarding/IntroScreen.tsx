import React from "react";
import { ScrollView, StyleSheet, Text, View, ImageBackground } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import BoutonContinuer from "../../components/onboarding/BoutonContinuer";

export default function IntroScreen() {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={require("../../assets/welcome/fond_accueil.png")}
      style={styles.container}
      resizeMode="cover"
    >
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.zoneTexte}>
            <Text style={styles.texte}>
              Avant de commencer, j'aimerais apprendre à te connaître un tout petit peu.
            </Text>
            <Text style={styles.texte}>
              Comme ça, je pourrai vraiment prendre soin de ton petit panier.
            </Text>
            <Text style={styles.decor}>🐾  ♥  🐾</Text>
          </View>

          <View style={styles.boutonConteneur}>
            <BoutonContinuer
              texte="Commençons"
              onPress={() => navigation.navigate("Name" as never)}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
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
    paddingHorizontal: 30,
    paddingTop: 60,
    paddingBottom: 36,
  },
  zoneTexte: {
    alignItems: "center",
  },
  texte: {
    fontSize: 17,
    color: "#3D2F26",
    textAlign: "center",
    lineHeight: 30,
    marginBottom: 12,
  },
  decor: {
    fontSize: 20,
    textAlign: "center",
    marginTop: 16,
  },
  boutonConteneur: {
    alignItems: "center",
  },
});
