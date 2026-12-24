import React, { useState } from "react";
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Location from "expo-location";
import GabaritOnboarding from "../../components/onboarding/GabaritOnboarding";

export default function GeolocalisationScreen() {
  const navigation = useNavigation();
  const [chargement, setChargement] = useState(false);
  const [message, setMessage] = useState("");

  const continuer = () => navigation.navigate("Privacy" as never);

  const activer = async () => {
    setChargement(true);
    setMessage("");
    try {
      const resultat = await Location.requestForegroundPermissionsAsync();
      await AsyncStorage.setItem("localisation_statut", resultat.status);
      if (resultat.granted) {
        setMessage("Merci ! La localisation est autorisée. Tu pourras profiter des fonctionnalités de proximité lorsqu'elles seront disponibles.");
      } else {
        setMessage("Pas de souci, Petit Panier fonctionnera quand même. Tu pourras activer la localisation plus tard dans les réglages de ton téléphone.");
      }
    } catch (erreur) {
      console.error("Erreur lors de la demande de localisation :", erreur);
      await AsyncStorage.setItem("localisation_statut", "erreur");
      setMessage("Impossible de demander la localisation pour le moment. Tu peux continuer et réessayer plus tard.");
    } finally {
      setChargement(false);
    }
  };

  const plusTard = async () => {
    await AsyncStorage.setItem("localisation_statut", "plus_tard");
    continuer();
  };

  return (
    <GabaritOnboarding
      etape={4}
      titre="Un peu de proximité ?"
      sousTitre="Autorise la localisation si tu souhaites découvrir plus tard des lieux et services autour de toi. Tu gardes le contrôle, et tu peux refuser."
      texteBouton="Continuer"
      onSuivant={continuer}
    >
      <View style={styles.encart}>
        <Text style={styles.emoji}>📍</Text>
        <Text style={styles.texte}>Petit Panier ne suit pas tes déplacements. Cette autorisation servira aux fonctionnalités de proximité, quand elles seront disponibles.</Text>
      </View>
      <TouchableOpacity style={styles.bouton} onPress={activer} disabled={chargement} activeOpacity={0.8}>
        {chargement ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.boutonTexte}>Activer la localisation</Text>}
      </TouchableOpacity>
      {!!message && <Text style={styles.message}>{message}</Text>}
      <TouchableOpacity style={styles.secondaire} onPress={plusTard} disabled={chargement}>
        <Text style={styles.secondaireTexte}>Plus tard, peut-être</Text>
      </TouchableOpacity>
    </GabaritOnboarding>
  );
}

const styles = StyleSheet.create({
  encart: { backgroundColor: "#FBF3E9", borderRadius: 16, padding: 18, alignItems: "center", marginBottom: 16 },
  emoji: { fontSize: 32, marginBottom: 8 },
  texte: { color: "#6B5D53", fontSize: 14, lineHeight: 21, textAlign: "center" },
  bouton: { backgroundColor: "#A77B8F", borderRadius: 14, paddingVertical: 15, alignItems: "center", marginBottom: 12 },
  boutonTexte: { color: "#FFFFFF", fontSize: 15, fontWeight: "600" },
  message: { color: "#6B5D53", fontSize: 13, textAlign: "center", marginBottom: 12, lineHeight: 19 },
  secondaire: { paddingVertical: 12, alignItems: "center" },
  secondaireTexte: { color: "#8C7667", fontSize: 14, textDecorationLine: "underline" },
});
