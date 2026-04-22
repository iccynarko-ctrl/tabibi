import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { Appointment } from "@/constants/data";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

type Filter = "all" | "pending" | "confirmed" | "cancelled";

export default function AppointmentsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { appointments, cancelAppointment } = useApp();
  const [filter, setFilter] = useState<Filter>("all");

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const filtered = appointments.filter((a) => filter === "all" || a.status === filter);

  function handleCancel(apt: Appointment) {
    Alert.alert(
      "Annuler le rendez-vous",
      `Voulez-vous annuler votre rendez-vous avec ${apt.doctorName} le ${apt.date} à ${apt.time}?`,
      [
        { text: "Non", style: "cancel" },
        {
          text: "Oui, annuler",
          style: "destructive",
          onPress: () => {
            cancelAppointment(apt.id);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          },
        },
      ]
    );
  }

  const statusColor = {
    pending: "#f59e0b",
    confirmed: "#10b981",
    cancelled: "#ef4444",
  };

  const statusLabel = {
    pending: "En attente",
    confirmed: "Confirmé",
    cancelled: "Annulé",
  };

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "Tous" },
    { id: "pending", label: "En attente" },
    { id: "confirmed", label: "Confirmés" },
    { id: "cancelled", label: "Annulés" },
  ];

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 16, backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Mes Rendez-vous</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
        style={[styles.filterScroll, { backgroundColor: colors.card, borderBottomColor: colors.border }]}
      >
        {filters.map((f) => (
          <Pressable
            key={f.id}
            onPress={() => { setFilter(f.id); Haptics.selectionAsync(); }}
            style={[
              styles.filterChip,
              {
                backgroundColor: filter === f.id ? colors.primary : colors.muted,
                borderColor: filter === f.id ? colors.primary : colors.border,
              },
            ]}
          >
            <Text style={[styles.filterLabel, { color: filter === f.id ? "#fff" : colors.mutedForeground }]}>
              {f.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <ScrollView
        style={styles.flex}
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 20) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <View style={[styles.emptyIcon, { backgroundColor: colors.muted }]}>
              <Feather name="calendar" size={36} color={colors.mutedForeground} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>Aucun rendez-vous</Text>
            <Text style={[styles.emptyDesc, { color: colors.mutedForeground }]}>
              Vos rendez-vous avec des médecins apparaîtront ici
            </Text>
          </View>
        ) : (
          filtered.map((apt) => (
            <View key={apt.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.cardHeader}>
                <View style={[styles.doctorAvatar, { backgroundColor: colors.primary + "20" }]}>
                  <Text style={[styles.doctorInitial, { color: colors.primary }]}>
                    {apt.doctorName.replace("Dr. ", "").charAt(0)}
                  </Text>
                </View>
                <View style={styles.cardInfo}>
                  <Text style={[styles.doctorName, { color: colors.foreground }]}>{apt.doctorName}</Text>
                  <Text style={[styles.specialty, { color: colors.primary }]}>{apt.specialty}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: statusColor[apt.status] + "20" }]}>
                  <Text style={[styles.statusText, { color: statusColor[apt.status] }]}>
                    {statusLabel[apt.status]}
                  </Text>
                </View>
              </View>

              <View style={[styles.divider, { backgroundColor: colors.border }]} />

              <View style={styles.dateRow}>
                <View style={styles.dateMeta}>
                  <Feather name="calendar" size={14} color={colors.mutedForeground} />
                  <Text style={[styles.dateText, { color: colors.foreground }]}>{apt.date}</Text>
                </View>
                <View style={styles.dateMeta}>
                  <Feather name="clock" size={14} color={colors.mutedForeground} />
                  <Text style={[styles.dateText, { color: colors.foreground }]}>{apt.time}</Text>
                </View>
              </View>

              {apt.notes && (
                <Text style={[styles.notes, { color: colors.mutedForeground }]}>{apt.notes}</Text>
              )}

              {apt.status !== "cancelled" && (
                <Pressable
                  onPress={() => handleCancel(apt)}
                  style={[styles.cancelBtn, { borderColor: "#ef4444" }]}
                >
                  <Text style={[styles.cancelBtnText, { color: "#ef4444" }]}>Annuler</Text>
                </Pressable>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  title: { fontSize: 24, fontWeight: "700" },
  filterScroll: { flexGrow: 0, borderBottomWidth: 1 },
  filterRow: { paddingHorizontal: 16, paddingVertical: 12, gap: 8 },
  filterChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  filterLabel: { fontSize: 13, fontWeight: "600" },
  scroll: { padding: 16, gap: 12 },
  empty: { alignItems: "center", paddingTop: 60, gap: 12 },
  emptyIcon: { width: 80, height: 80, borderRadius: 40, alignItems: "center", justifyContent: "center" },
  emptyTitle: { fontSize: 18, fontWeight: "600" },
  emptyDesc: { fontSize: 14, textAlign: "center", paddingHorizontal: 32, lineHeight: 22 },
  card: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    gap: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: 12 },
  doctorAvatar: { width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center" },
  doctorInitial: { fontSize: 18, fontWeight: "700" },
  cardInfo: { flex: 1 },
  doctorName: { fontSize: 15, fontWeight: "600" },
  specialty: { fontSize: 12, fontWeight: "500" },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  statusText: { fontSize: 11, fontWeight: "700" },
  divider: { height: 1 },
  dateRow: { flexDirection: "row", gap: 20 },
  dateMeta: { flexDirection: "row", alignItems: "center", gap: 6 },
  dateText: { fontSize: 14, fontWeight: "500" },
  notes: { fontSize: 13, fontStyle: "italic", lineHeight: 20 },
  cancelBtn: { borderWidth: 1, borderRadius: 10, paddingVertical: 10, alignItems: "center" },
  cancelBtnText: { fontSize: 14, fontWeight: "600" },
});
