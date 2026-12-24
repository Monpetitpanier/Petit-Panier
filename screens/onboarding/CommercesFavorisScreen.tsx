import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import GabaritOnboarding from "../../components/onboarding/GabaritOnboarding";
import { useOnboarding } from "../../contexts/OnboardingContext";

export default function CommercesFavorisScreen() {
  const navigation = useNavigation();
  const { magasins, setMagasins, boulangeries, setBoulangeries } = useOnboarding();

  const modifierListe = (
    valeur: string,
    liste: string[],
    setter: (liste: string[]) => void,
    index: number
  ) => {
    const nouvelleListe = [...liste];
    nouvelleListe[index] = valeur;
    setter(nouvelleListe);
  };

  const champs = (liste: string[], setter: (liste: string[]) => void, placeholder: string) =>
    [0, 1, 2].map((index) => (
      <TextInput
        key={index}
        style={styles.input}
        placeholder={`${placeholder} ${index + 1}`}
        placeholderTextColor="#9C8C7E"
        value={liste[index] || ""}
        onChangeText={(valeur) => modifierListe(valeur, liste, setter, index)}
        maxLength={60}
        returnKeyType={index === 2 ? "done" : "next"}
      />
    ));

  return (
    <GabaritOnboarding
      etape={4}
      titre="Tes commerces préférés"
      sousTitre="Ajoute jusqu’à 3 magasins et 3 boulangeries. Tu pourras les modifier plus tard, ou passer cette étape."
      texteBouton="Suivant"
      onSuivant={() => navigation.navigate("Geolocalisation" as never)}
    >
      <View style={styles.section}>
        <Text style={styles.titre}>🛒 Mes magasins</Text>
        {champs(magasins, setMagasins, "Magasin")}
      </View>
      <View style={styles.section}>
        <Text style={styles.titre}>🥖 Mes boulangeries</Text>
        {champs(boulangeries, setBoulangeries, "Boulangerie")}
      </View>
      <Text style={styles.aide}>Par exemple : Lidl, Carrefour, Intermarché… ou le nom de ta boulangerie.</Text>
    </GabaritOnboarding>
  );
}

const styles = StyleSheet.create({
  section: { marginBottom: 18 },
  titre: { fontSize: 16, fontWeight: "600", color: "#4B4036", marginBottom: 10 },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#4B4036",
    borderWidth: 1,
    borderColor: "#E8DFD3",
    marginBottom: 8,
  },
  aide: { fontSize: 12, color: "#9C8C7E", textAlign: "center", marginTop: 4 },
});
