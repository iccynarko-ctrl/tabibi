import { Feather, FontAwesome } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { RatingStars } from "@/components/RatingStars";
import { MOCK_DOCTORS } from "@/constants/data";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

export default function DoctorDetailScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { favorites, toggleFavorite } = useApp();

  const doctor = MOCK_DOCTORS.find((d) => d.id === id);
  const isFav = favorites.includes(id ?? "");

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  if (!doctor) {
    return (
      <View style={[styles.flex, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.foreground, padding: 20 }}>Médecin introuvable</Text>
      </View>
    );
  }

  const initials = doctor.name.replace("Dr. ", "").split(" ").map((n) => n[0]).join("").slice(0, 2);
  const today = new Date().getDay();
  const dayNames = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  const todayName = dayNames[today];
  const todayHours = doctor.workingHours.find((h) => h.day === todayName);

  function handleCall() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Linking.openURL(`tel:${doctor.phone.replace(/\s/g, "")}`);
  }

  function handleMaps() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const url = Platform.select({
      ios: `maps:?q=${doctor.lat},${doctor.lng}`,
      android: `geo:${doctor.lat},${doctor.lng}?q=${doctor.lat},${doctor.lng}`,
      default: `https://www.google.com/maps?q=${doctor.lat},${doctor.lng}`,
    });
    Linking.openURL(url ?? "");
  }

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 8, backgroundColor: colors.primary }]}>
        <View style={styles.headerRow}>
          <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={8}>
            <Feather name="arrow-left" size={22} color="#fff" />
          </Pressable>
          <Pressable onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); toggleFavorite(id ?? ""); }} hitSlop={8}>
            <FontAwesome name={isFav ? "heart" : "heart-o"} size={22} color={isFav ? "#fca5a5" : "#fff"} />
          </Pressable>
        </View>

        <View style={styles.profileSection}>
          <View style={[styles.avatar, { backgroundColor: "rgba(255,255,255,0.25)" }]}>
            <Text style={styles.initials}>{initials}</Text>
          </View>
          <Text style={styles.doctorName}>{doctor.name}</Text>
          <Text style={styles.specialty}>{doctor.specialty}</Text>
          <RatingStars rating={doctor.rating} reviewCount={doctor.reviewCount} size={14} />
        </View>
      </View>

      <ScrollView
        style={styles.flex}
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 80 + (Platform.OS === "web" ? 34 : 0) }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsRow}>
          {[
            { label: "Expérience", value: `${doctor.experience} ans`, icon: "award" as const },
            { label: "Prix", value: `${doctor.price.toLocaleString()} DA`, icon: "tag" as const },
            { label: "Secteur", value: doctor.sector === "private" ? "Privé" : "Public", icon: "home" as const },
          ].map((s) => (
            <View key={s.label} style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Feather name={s.icon} size={16} color={colors.primary} />
              <Text style={[styles.statValue, { color: colors.foreground }]}>{s.value}</Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{s.label}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Informations</Text>
          {[
            { icon: "map-pin" as const, label: doctor.address, sub: `${doctor.city}, ${doctor.wilaya}` },
            { icon: "phone" as const, label: doctor.phone },
            { icon: "map" as const, label: `${doctor.distance < 1 ? `${(doctor.distance * 1000).toFixed(0)} m` : `${doctor.distance.toFixed(1)} km`} de vous` },
          ].map((item, i) => (
            <View key={i} style={styles.infoRow}>
              <View style={[styles.infoIcon, { backgroundColor: colors.primary + "15" }]}>
                <Feather name={item.icon} size={16} color={colors.primary} />
              </View>
              <View style={styles.infoText}>
                <Text style={[styles.infoMain, { color: colors.foreground }]}>{item.label}</Text>
                {item.sub && <Text style={[styles.infoSub, { color: colors.mutedForeground }]}>{item.sub}</Text>}
              </View>
            </View>
          ))}
        </View>

        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Horaires</Text>
          {doctor.workingHours.map((h) => (
            <View key={h.day} style={[styles.hoursRow, h.day === todayName && { backgroundColor: colors.primary + "10", borderRadius: 8, paddingHorizontal: 8 }]}>
              <Text style={[styles.dayName, { color: h.day === todayName ? colors.primary : colors.foreground, fontWeight: h.day === todayName ? "700" : "400" }]}>
                {h.day}
                {h.day === todayName ? " (Aujourd'hui)" : ""}
              </Text>
              <Text style={[styles.hoursText, { color: h.closed ? "#ef4444" : colors.mutedForeground }]}>
                {h.closed ? "Fermé" : `${h.open} – ${h.close}`}
              </Text>
            </View>
          ))}
        </View>

        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Disponibilité aujourd'hui</Text>
          <View style={[styles.availBadge, { backgroundColor: doctor.available ? "#10b98115" : "#ef444415" }]}>
            <View style={[styles.availDot, { backgroundColor: doctor.available ? "#10b981" : "#ef4444" }]} />
            <Text style={[styles.availText, { color: doctor.available ? "#10b981" : "#ef4444" }]}>
              {doctor.available
                ? `Disponible · ${todayHours && !todayHours.closed ? `${todayHours.open} – ${todayHours.close}` : "Horaires non disponibles"}`
                : "Indisponible aujourd'hui"}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 8), backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <Pressable onPress={handleCall} style={[styles.footerBtn, { backgroundColor: colors.secondary, borderColor: colors.border }]}>
          <Feather name="phone" size={20} color={colors.primary} />
          <Text style={[styles.footerBtnText, { color: colors.primary }]}>Appeler</Text>
        </Pressable>
        <Pressable onPress={handleMaps} style={[styles.footerBtn, { backgroundColor: colors.secondary, borderColor: colors.border }]}>
          <Feather name="map" size={20} color={colors.primary} />
          <Text style={[styles.footerBtnText, { color: colors.primary }]}>Itinéraire</Text>
        </Pressable>
        <Pressable
          onPress={() => router.push({ pathname: "/booking/[id]", params: { id: doctor.id } })}
          style={[styles.footerBtnPrimary, { backgroundColor: colors.primary }]}
        >
          <Feather name="calendar" size={20} color="#fff" />
          <Text style={styles.footerBtnPrimaryText}>Prendre RDV</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 24 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  backBtn: { padding: 4 },
  profileSection: { alignItems: "center", gap: 6 },
  avatar: { width: 80, height: 80, borderRadius: 40, alignItems: "center", justifyContent: "center", marginBottom: 4 },
  initials: { fontSize: 28, fontWeight: "700", color: "#fff" },
  doctorName: { fontSize: 22, fontWeight: "700", color: "#fff" },
  specialty: { fontSize: 14, color: "rgba(255,255,255,0.85)" },
  scroll: { padding: 16, gap: 12 },
  statsRow: { flexDirection: "row", gap: 10 },
  statCard: { flex: 1, alignItems: "center", padding: 12, borderRadius: 14, borderWidth: 1, gap: 4 },
  statValue: { fontSize: 13, fontWeight: "700", textAlign: "center" },
  statLabel: { fontSize: 11, textAlign: "center" },
  section: { borderRadius: 14, borderWidth: 1, padding: 14, gap: 10 },
  sectionTitle: { fontSize: 16, fontWeight: "700", marginBottom: 4 },
  infoRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  infoIcon: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  infoText: { flex: 1 },
  infoMain: { fontSize: 14, fontWeight: "500" },
  infoSub: { fontSize: 12, marginTop: 1 },
  hoursRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 5 },
  dayName: { fontSize: 13 },
  hoursText: { fontSize: 13 },
  availBadge: { flexDirection: "row", alignItems: "center", gap: 8, padding: 12, borderRadius: 10 },
  availDot: { width: 8, height: 8, borderRadius: 4 },
  availText: { fontSize: 14, fontWeight: "600" },
  footer: { flexDirection: "row", gap: 10, padding: 16, borderTopWidth: 1 },
  footerBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 12, borderRadius: 12, borderWidth: 1 },
  footerBtnText: { fontSize: 14, fontWeight: "600" },
  footerBtnPrimary: { flex: 2, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 12, borderRadius: 12 },
  footerBtnPrimaryText: { color: "#fff", fontSize: 14, fontWeight: "700" },
});
