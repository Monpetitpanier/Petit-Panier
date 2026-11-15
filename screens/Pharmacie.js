
import React, { useState } from "react";

import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useSante } from "../contexts/SanteContext";

import { Colors } from "../theme/colors";
import { Radius } from "../theme/radius";
import { Shadow } from "../theme/shadow";
import { Spacing } from "../theme/spacing";

export default function Pharmacie() {
  const navigation = useNavigation();

  const {
    pharmacie,
    ajouterProduitPharmacie,
    modifierProduitPharmacie,
    supprimerProduitPharmacie,
  } = useSante();

  const [formulaireVisible, setFormulaireVisible] = useState(false);
  const [nom, setNom] = useState("");
  const [quantite, setQuantite] = useState("");
  const [datePeremption, setDatePeremption] = useState("");

  // =======================================
  // AJOUTER UN PRODUIT
  // =======================================

  function enregistrerProduit() {
    if (!nom.trim()) {
      Alert.alert(
        "Nom obligatoire",
        "Indique le nom du produit."
      );
      return;
    }

    ajouterProduitPharmacie({
      id: `${Date.now()}`,
      nom: nom.trim(),
      quantite: quantite.trim()
        ? Number(quantite)
        : undefined,
      datePeremption: datePeremption.trim() || null,
    });

    setNom("");
    setQuantite("");
    setDatePeremption("");
    setFormulaireVisible(false);

    Alert.alert(
      "Produit enregistré",
      "Le produit a bien été ajouté à votre pharmacie."
    );
  }

  // =======================================
  // MODIFIER LA QUANTITÉ
  // =======================================

  function modifierQuantite(produit, variation) {
    const quantiteActuelle =
      Number(produit.quantite) || 0;

    const nouvelleQuantite = Math.max(
      0,
      quantiteActuelle + variation
    );

    modifierProduitPharmacie({
      ...produit,
      quantite: nouvelleQuantite,
    });
  }

  // =======================================
  // SUPPRIMER UN PRODUIT
  // =======================================

  function confirmerSuppression(produit) {
    Alert.alert(
      "Supprimer ce produit ?",
      `Veux-tu retirer ${produit.nom} de ta pharmacie ?`,
      [
        {
          text: "Annuler",
          style: "cancel",
        },
        {
          text: "Supprimer",
          style: "destructive",
          onPress: () =>
            supprimerProduitPharmacie(produit.id),
        },
      ]
    );
  }

  // =======================================
  // AFFICHAGE
  // =======================================

  return (
    <SafeAreaView style={styles.container}>

      <TouchableOpacity
        style={styles.boutonRetour}
        onPress={() => navigation.goBack()}
      >
        <MaterialCommunityIcons
          name="chevron-left"
          size={28}
          color={Colors.text}
        />
      </TouchableOpacity>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        <Text style={styles.titre}>
          Pharmacie
        </Text>

        <Text style={styles.sousTitre}>
          Garder à portée de main les essentiels pour les petits soins du quotidien.
        </Text>

        {/* BOUTON AJOUTER */}

        <TouchableOpacity
          style={styles.boutonAjouter}
          onPress={() =>
            setFormulaireVisible(!formulaireVisible)
          }
        >
          <MaterialCommunityIcons
            name={formulaireVisible ? "close" : "plus"}
            size={22}
            color={Colors.text}
          />

          <Text style={styles.texteBoutonAjouter}>
            {formulaireVisible
              ? "Annuler"
              : "Ajouter un produit"}
          </Text>
        </TouchableOpacity>

        {/* FORMULAIRE */}

        {formulaireVisible && (
          <View style={styles.formulaire}>

            <Text style={styles.labelChamp}>
              Nom du produit *
            </Text>

            <TextInput
              style={styles.champ}
              placeholder="Ex. : Pansements"
              placeholderTextColor={Colors.subtitle}
              value={nom}
              onChangeText={setNom}
            />

            <Text style={styles.labelChamp}>
              Quantité disponible (facultatif)
            </Text>

            <TextInput
              style={styles.champ}
              placeholder="Ex. : 20"
              placeholderTextColor={Colors.subtitle}
              value={quantite}
              onChangeText={setQuantite}
              keyboardType="numeric"
            />

            <Text style={styles.labelChamp}>
              Date de péremption (facultatif)
            </Text>

            <TextInput
              style={styles.champ}
              placeholder="Ex. : 31/12/2027"
              placeholderTextColor={Colors.subtitle}
              value={datePeremption}
              onChangeText={setDatePeremption}
            />

            <TouchableOpacity
              style={styles.boutonEnregistrer}
              onPress={enregistrerProduit}
            >
              <Text style={styles.texteEnregistrer}>
                Enregistrer le produit
              </Text>
            </TouchableOpacity>

          </View>
        )}

        {/* RÉSUMÉ */}

        <View style={styles.resume}>
          <Text style={styles.nombre}>
            {pharmacie.length}
          </Text>

          <Text style={styles.texteResume}>
            produit{pharmacie.length > 1 ? "s" : ""} enregistré
            {pharmacie.length > 1 ? "s" : ""}
          </Text>
        </View>

        {/* LISTE DES PRODUITS */}

        {pharmacie.length === 0 ? (

          <View style={styles.carteVide}>
            <Text style={styles.emoji}>
              🩹
            </Text>

            <Text style={styles.titreVide}>
              Votre pharmacie est vide
            </Text>

            <Text style={styles.texteVide}>
              Vos pansements, produits de soin et essentiels de premiers secours
              apparaîtront ici.
            </Text>
          </View>

        ) : (

          pharmacie.map((produit) => (
            <View
              key={produit.id}
              style={styles.carteProduit}
            >

              {/* INFORMATIONS DU PRODUIT */}

<View style={styles.zoneDetails}>
  <View style={styles.iconeProduit}>
    <Text style={styles.emojiCarte}>
      🩹
    </Text>
  </View>

  <View style={styles.texteProduit}>
    <Text style={styles.nomProduit}>
      {produit.nom}
    </Text>

    <Text style={styles.details}>
      Quantité : {produit.quantite ?? "Non renseignée"}
    </Text>

    {produit.datePeremption && (
      <Text style={styles.peremption}>
        Péremption : {produit.datePeremption}
      </Text>
    )}
  </View>
</View>

              {/* COMMANDES DU STOCK */}

              <View style={styles.actionsStock}>

                <TouchableOpacity
                  style={styles.boutonStock}
                  onPress={() => modifierQuantite(produit, -1)}
                >
                  <MaterialCommunityIcons
                    name="minus"
                    size={20}
                    color={Colors.text}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.boutonStock}
                  onPress={() => modifierQuantite(produit, 1)}
                >
                  <MaterialCommunityIcons
                    name="plus"
                    size={20}
                    color={Colors.text}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.boutonSupprimer}
                  onPress={() => confirmerSuppression(produit)}
                >
                  <MaterialCommunityIcons
                    name="trash-can-outline"
                    size={20}
                    color="#B94A48"
                  />
                </TouchableOpacity>

              </View>

            </View>
          ))

        )}

      </ScrollView>
    </SafeAreaView>
  );
}

// =======================================
// STYLES
// =======================================

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xl,
  },

  boutonRetour: {
    marginLeft: Spacing.md,
    marginTop: Spacing.sm,
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 22,
  },

  titre: {
    marginTop: Spacing.md,
    fontSize: 30,
    fontWeight: "700",
    color: Colors.text,
  },

  sousTitre: {
    marginTop: Spacing.xs,
    marginBottom: Spacing.xl,
    fontSize: 16,
    lineHeight: 23,
    color: Colors.subtitle,
  },

  boutonAjouter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.card,
    borderRadius: Radius.large,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    ...Shadow.card,
  },

  texteBoutonAjouter: {
    marginLeft: Spacing.sm,
    fontSize: 16,
    fontWeight: "600",
    color: Colors.text,
  },

  formulaire: {
    backgroundColor: Colors.card,
    borderRadius: Radius.large,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    ...Shadow.card,
  },

  labelChamp: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.text,
    marginBottom: Spacing.xs,
    marginTop: Spacing.sm,
  },

  champ: {
    borderWidth: 1,
    borderColor: Colors.subtitle,
    borderRadius: Radius.large,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    fontSize: 16,
    color: Colors.text,
  },

  boutonEnregistrer: {
    alignItems: "center",
    backgroundColor: Colors.background,
    borderRadius: Radius.large,
    padding: Spacing.md,
    marginTop: Spacing.lg,
  },

  texteEnregistrer: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.text,
  },

  resume: {
    flexDirection: "row",
    alignItems: "baseline",
    marginBottom: Spacing.lg,
  },

  nombre: {
    fontSize: 32,
    fontWeight: "700",
    color: Colors.text,
  },

  texteResume: {
    marginLeft: Spacing.sm,
    fontSize: 16,
    color: Colors.subtitle,
  },

  carteVide: {
    alignItems: "center",
    backgroundColor: Colors.card,
    borderRadius: Radius.large,
    padding: Spacing.xl,
    ...Shadow.card,
  },

  emoji: {
    fontSize: 42,
    marginBottom: Spacing.md,
  },

  titreVide: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.text,
  },

  texteVide: {
    marginTop: Spacing.sm,
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
    color: Colors.subtitle,
  },

  carteProduit: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.card,
    borderRadius: Radius.large,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadow.card,
  },

  zoneDetails: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  iconeProduit: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.background,
    marginRight: Spacing.md,
  },

  emojiCarte: {
    fontSize: 25,
  },

  texteProduit: {
    flex: 1,
  },

  nomProduit: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.text,
  },

  details: {
    marginTop: 3,
    fontSize: 14,
    color: Colors.subtitle,
  },

  peremption: {
    marginTop: 2,
    fontSize: 13,
    color: Colors.subtitle,
  },

  actionsStock: {
    flexDirection: "row",
    alignItems: "center",
  },

  boutonStock: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.background,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 3,
  },

  boutonSupprimer: {
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 3,
  },

});
