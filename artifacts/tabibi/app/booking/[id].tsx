import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { MOCK_DOCTORS, TIME_SLOTS } from "@/constants/data";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

export default function BookingScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addAppointment } = useApp();
  const doctor = MOCK_DOCTORS.find((d) => d.id === id);

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [confirming, setConfirming] = useState(false);

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const today = new Date();
  const dates = Array.from({ length: 10 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() + i + 1);
    return {
      key: d.toISOString().split("T")[0],
      dayName: d.toLocaleDateString("fr-FR", { weekday: "short" }),
      day: d.getDate(),
      month: d.toLocaleDateString("fr-FR", { month: "short" }),
    };
  });

  async function handleConfirm() {
    if (!selectedDate || !selectedTime) {
      Alert.alert("Erreur", "Veuillez sélectionner une date et une heure");
      return;
    }
    if (!doctor) return;
    setConfirming(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await addAppointment({
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      date: selectedDate,
      time: selectedTime,
      status: "pending",
      notes: notes.trim() || undefined,
    });
    setConfirming(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert(
      "Rendez-vous confirmé !",
      `Votre rendez-vous avec ${doctor.name} est enregistré pour le ${selectedDate} à ${selectedTime}. Vous recevrez une confirmation prochainement.`,
      [{ text: "OK", onPress: () => router.replace("/(tabs)/appointments") }]
    );
  }

  if (!doctor) {
    return (
      <View style={[styles.flex, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.foreground, padding: 20 }}>Médecin introuvable</Text>
      </View>
    );
  }

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 8, backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <View style={styles.headerRow}>
          <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={8}>
            <Feather name="arrow-left" size={22} color={colors.foreground} />
          </Pressable>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Prendre RDV</Text>
          <View style={{ width: 30 }} />
        </View>
      </View>

      <ScrollView
        style={styles.flex}
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 100 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.doctorBanner, { backgroundColor: colors.primary + "15", borderColor: colors.primary + "30" }]}>
          <View style={[styles.docAvatar, { backgroundColor: colors.primary }]}>
            <Text style={styles.docInitials}>
              {doctor.name.replace("Dr. ", "").split(" ").map((n) => n[0]).join("").slice(0, 2)}
            </Text>
          </View>
          <View style={styles.docInfo}>
            <Text style={[styles.docName, { color: colors.foreground }]}>{doctor.name}</Text>
            <Text style={[styles.docSpec, { color: colors.primary }]}>{doctor.specialty}</Text>
            <Text style={[styles.docPrice, { color: colors.mutedForeground }]}>
              Consultation: {doctor.price.toLocaleString()} DA
            </Text>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Choisir une date</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.datesRow}>
          {dates.map((d) => {
            const isSelected = selectedDate === d.key;
            return (
              <Pressable
                key={d.key}
                onPress={() => { setSelectedDate(d.key); Haptics.selectionAsync(); }}
                style={[
                  styles.dateChip,
                  {
                    backgroundColor: isSelected ? colors.primary : colors.card,
                    borderColor: isSelected ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text style={[styles.dateDayName, { color: isSelected ? "rgba(255,255,255,0.8)" : colors.mutedForeground }]}>
                  {d.dayName}
                </Text>
                <Text style={[styles.dateDay, { color: isSelected ? "#fff" : colors.foreground }]}>
                  {d.day}
                </Text>
                <Text style={[styles.dateMonth, { color: isSelected ? "rgba(255,255,255,0.8)" : colors.mutedForeground }]}>
                  {d.month}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Choisir une heure</Text>
        <View style={styles.timesGrid}>
          {TIME_SLOTS.map((t) => {
            const isSelected = selectedTime === t;
            return (
              <Pressable
                key={t}
                onPress={() => { setSelectedTime(t); Haptics.selectionAsync(); }}
                style={[
                  styles.timeChip,
                  {
                    backgroundColor: isSelected ? colors.primary : colors.card,
                    borderColor: isSelected ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text style={[styles.timeText, { color: isSelected ? "#fff" : colors.foreground }]}>
                  {t}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Notes (optionnel)</Text>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          placeholder="Décrivez brièvement votre problème..."
          placeholderTextColor={colors.mutedForeground}
          multiline
          numberOfLines={4}
          style={[
            styles.notesInput,
            { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground },
          ]}
          textAlignVertical="top"
        />

        {selectedDate && selectedTime && (
          <View style={[styles.summary, { backgroundColor: colors.primary + "10", borderColor: colors.primary + "30" }]}>
            <Feather name="calendar" size={18} color={colors.primary} />
            <Text style={[styles.summaryText, { color: colors.foreground }]}>
              {selectedDate} à {selectedTime}
            </Text>
          </View>
        )}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 8), backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <Pressable
          onPress={handleConfirm}
          disabled={!selectedDate || !selectedTime || confirming}
          style={[
            styles.confirmBtn,
            {
              backgroundColor: selectedDate && selectedTime ? colors.primary : colors.muted,
            },
          ]}
        >
          <Feather name="check-circle" size={20} color={selectedDate && selectedTime ? "#fff" : colors.mutedForeground} />
          <Text style={[styles.confirmText, { color: selectedDate && selectedTime ? "#fff" : colors.mutedForeground }]}>
            {confirming ? "Confirmation..." : "Confirmer le rendez-vous"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 14, borderBottomWidth: 1 },
  headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 18, fontWeight: "700" },
  scroll: { padding: 16, gap: 14 },
  doctorBanner: { flexDirection: "row", alignItems: "center", gap: 14, padding: 14, borderRadius: 14, borderWidth: 1 },
  docAvatar: { width: 52, height: 52, borderRadius: 26, alignItems: "center", justifyContent: "center" },
  docInitials: { fontSize: 18, fontWeight: "700", color: "#fff" },
  docInfo: { flex: 1, gap: 2 },
  docName: { fontSize: 16, fontWeight: "600" },
  docSpec: { fontSize: 13, fontWeight: "500" },
  docPrice: { fontSize: 12 },
  sectionTitle: { fontSize: 16, fontWeight: "700" },
  datesRow: { gap: 10, paddingRight: 4 },
  dateChip: { alignItems: "center", padding: 12, borderRadius: 14, borderWidth: 1, minWidth: 62, gap: 2 },
  dateDayName: { fontSize: 11, textTransform: "uppercase", letterSpacing: 0.5 },
  dateDay: { fontSize: 20, fontWeight: "700" },
  dateMonth: { fontSize: 11 },
  timesGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  timeChip: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10, borderWidth: 1 },
  timeText: { fontSize: 14, fontWeight: "600" },
  notesInput: { padding: 14, borderRadius: 12, borderWidth: 1, fontSize: 14, minHeight: 90 },
  summary: { flexDirection: "row", alignItems: "center", gap: 10, padding: 14, borderRadius: 12, borderWidth: 1 },
  summaryText: { fontSize: 14, fontWeight: "600" },
  footer: { padding: 16, borderTopWidth: 1 },
  confirmBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, paddingVertical: 16, borderRadius: 14 },
  confirmText: { fontSize: 16, fontWeight: "700" },
});
