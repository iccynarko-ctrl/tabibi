import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

export default function OnboardingScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { setUserProfile, setLocation } = useApp();

  const [step, setStep] = useState(0);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("+213 ");
  const [locating, setLocating] = useState(false);

  const steps = [
    { label: "Bienvenue", icon: "heart" as const },
    { label: "Informations", icon: "user" as const },
    { label: "Localisation", icon: "map-pin" as const },
  ];

  function handleNext() {
    if (step === 0) {
      setStep(1);
    } else if (step === 1) {
      if (!firstName.trim() || !lastName.trim() || !age.trim() || !phone.trim()) {
        Alert.alert("Erreur", "Veuillez remplir tous les champs");
        return;
      }
      if (isNaN(Number(age)) || Number(age) < 1 || Number(age) > 120) {
        Alert.alert("Erreur", "Veuillez entrer un âge valide");
        return;
      }
      if (!phone.startsWith("+213")) {
        Alert.alert("Erreur", "Le numéro doit commencer par +213");
        return;
      }
      setStep(2);
    }
  }

  async function handleLocation() {
    setLocating(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      if (Platform.OS !== "web") {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          Alert.alert("Permission refusée", "L'application a besoin de votre localisation pour trouver les médecins proches de vous.");
          setLocating(false);
          return;
        }
        const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        await setLocation({
          lat: loc.coords.latitude,
          lng: loc.coords.longitude,
          city: "Alger",
          wilaya: "Alger",
        });
      } else {
        await setLocation({ lat: 36.7372, lng: 3.0867, city: "Alger", wilaya: "Alger" });
      }
      await completeOnboarding();
    } catch (e) {
      await setLocation({ lat: 36.7372, lng: 3.0867, city: "Alger", wilaya: "Alger" });
      await completeOnboarding();
    } finally {
      setLocating(false);
    }
  }

  async function completeOnboarding() {
    await setUserProfile({
      firstName,
      lastName,
      age,
      phone,
      onboardingComplete: true,
    });
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.replace("/(tabs)");
  }

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        style={styles.flex}
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 20), paddingBottom: insets.bottom + 40 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={[styles.logoCircle, { backgroundColor: colors.primary }]}>
            <Feather name="heart" size={32} color="#fff" />
          </View>
          <Text style={[styles.appName, { color: colors.primary }]}>طبيبي</Text>
          <Text style={[styles.appNameLatin, { color: colors.foreground }]}>Tabibi</Text>
          <Text style={[styles.tagline, { color: colors.mutedForeground }]}>
            Votre médecin, proche de vous
          </Text>
        </View>

        <View style={styles.stepsRow}>
          {steps.map((s, i) => (
            <View key={i} style={styles.stepItem}>
              <View
                style={[
                  styles.stepDot,
                  {
                    backgroundColor: i <= step ? colors.primary : colors.muted,
                    borderColor: i <= step ? colors.primary : colors.border,
                  },
                ]}
              >
                {i < step ? (
                  <Feather name="check" size={12} color="#fff" />
                ) : (
                  <Text style={[styles.stepNum, { color: i === step ? "#fff" : colors.mutedForeground }]}>
                    {i + 1}
                  </Text>
                )}
              </View>
              {i < steps.length - 1 && (
                <View style={[styles.stepLine, { backgroundColor: i < step ? colors.primary : colors.border }]} />
              )}
            </View>
          ))}
        </View>

        {step === 0 && (
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: colors.foreground }]}>
              Bienvenue sur Tabibi
            </Text>
            <Text style={[styles.stepDesc, { color: colors.mutedForeground }]}>
              Trouvez les meilleurs médecins, hôpitaux et laboratoires près de chez vous en Algérie.
            </Text>
            <View style={styles.features}>
              {[
                { icon: "map-pin" as const, text: "Médecins proches par GPS" },
                { icon: "calendar" as const, text: "Prise de rendez-vous facile" },
                { icon: "star" as const, text: "Avis et notations" },
                { icon: "phone" as const, text: "Contact direct" },
              ].map((f, i) => (
                <View key={i} style={[styles.featureItem, { backgroundColor: colors.card, borderColor: colors.border }]}>
                  <View style={[styles.featureIcon, { backgroundColor: colors.primary + "15" }]}>
                    <Feather name={f.icon} size={18} color={colors.primary} />
                  </View>
                  <Text style={[styles.featureText, { color: colors.foreground }]}>{f.text}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {step === 1 && (
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: colors.foreground }]}>
              Vos informations
            </Text>
            <Text style={[styles.stepDesc, { color: colors.mutedForeground }]}>
              Ces informations nous permettent de personnaliser votre expérience.
            </Text>

            <View style={styles.form}>
              {[
                { label: "Prénom", value: firstName, setter: setFirstName, placeholder: "Ahmed", keyboard: "default" as const },
                { label: "Nom", value: lastName, setter: setLastName, placeholder: "Benali", keyboard: "default" as const },
                { label: "Âge", value: age, setter: setAge, placeholder: "35", keyboard: "number-pad" as const },
                { label: "Téléphone", value: phone, setter: setPhone, placeholder: "+213 555 123 456", keyboard: "phone-pad" as const },
              ].map((field) => (
                <View key={field.label} style={styles.fieldGroup}>
                  <Text style={[styles.label, { color: colors.foreground }]}>{field.label}</Text>
                  <TextInput
                    value={field.value}
                    onChangeText={field.setter}
                    placeholder={field.placeholder}
                    placeholderTextColor={colors.mutedForeground}
                    keyboardType={field.keyboard}
                    style={[
                      styles.input,
                      { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground },
                    ]}
                  />
                </View>
              ))}
            </View>
          </View>
        )}

        {step === 2 && (
          <View style={styles.stepContent}>
            <Text style={[styles.stepTitle, { color: colors.foreground }]}>
              Votre localisation
            </Text>
            <Text style={[styles.stepDesc, { color: colors.mutedForeground }]}>
              Activez la localisation GPS pour trouver les professionnels de santé les plus proches de vous.
            </Text>

            <Pressable
              onPress={handleLocation}
              disabled={locating}
              style={[
                styles.locButton,
                { backgroundColor: colors.primary, opacity: locating ? 0.8 : 1 },
              ]}
            >
              {locating ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Feather name="map-pin" size={24} color="#fff" />
              )}
              <Text style={styles.locButtonText}>
                {locating ? "Localisation en cours..." : "Activer ma localisation"}
              </Text>
            </Pressable>

            <Pressable onPress={completeOnboarding} style={styles.skipBtn}>
              <Text style={[styles.skipText, { color: colors.mutedForeground }]}>
                Passer cette étape
              </Text>
            </Pressable>
          </View>
        )}

        {step < 2 && (
          <Pressable
            onPress={handleNext}
            style={({ pressed }) => [
              styles.nextBtn,
              { backgroundColor: colors.primary, opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <Text style={styles.nextBtnText}>
              {step === 0 ? "Commencer" : "Continuer"}
            </Text>
            <Feather name="arrow-right" size={20} color="#fff" />
          </Pressable>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { paddingHorizontal: 24, flexGrow: 1 },
  header: { alignItems: "center", marginBottom: 32 },
  logoCircle: { width: 72, height: 72, borderRadius: 36, alignItems: "center", justifyContent: "center", marginBottom: 12 },
  appName: { fontSize: 36, fontWeight: "700", letterSpacing: 1 },
  appNameLatin: { fontSize: 18, fontWeight: "400", opacity: 0.7, marginTop: -4 },
  tagline: { fontSize: 14, marginTop: 6, textAlign: "center" },
  stepsRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", marginBottom: 28 },
  stepItem: { flexDirection: "row", alignItems: "center" },
  stepDot: { width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center", borderWidth: 2 },
  stepNum: { fontSize: 12, fontWeight: "600" },
  stepLine: { width: 40, height: 2, marginHorizontal: 4 },
  stepContent: { gap: 16 },
  stepTitle: { fontSize: 22, fontWeight: "700" },
  stepDesc: { fontSize: 14, lineHeight: 22 },
  features: { gap: 10, marginTop: 4 },
  featureItem: { flexDirection: "row", alignItems: "center", padding: 14, borderRadius: 12, borderWidth: 1, gap: 12 },
  featureIcon: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  featureText: { fontSize: 14, fontWeight: "500" },
  form: { gap: 14 },
  fieldGroup: { gap: 6 },
  label: { fontSize: 14, fontWeight: "600" },
  input: { paddingHorizontal: 14, paddingVertical: 13, borderRadius: 12, borderWidth: 1, fontSize: 15 },
  locButton: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 12, paddingVertical: 18, borderRadius: 16, marginTop: 12 },
  locButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  skipBtn: { alignItems: "center", marginTop: 16, paddingVertical: 8 },
  skipText: { fontSize: 14, textDecorationLine: "underline" },
  nextBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, paddingVertical: 16, borderRadius: 16, marginTop: 28 },
  nextBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
