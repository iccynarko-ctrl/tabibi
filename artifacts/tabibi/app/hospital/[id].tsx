import { Feather, FontAwesome5 } from "@expo/vector-icons";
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
import { MOCK_HOSPITALS } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export default function HospitalDetailScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const hospital = MOCK_HOSPITALS.find((h) => h.id === id);
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  if (!hospital) {
    return (
      <View style={[styles.flex, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.foreground, padding: 20 }}>Établissement introuvable</Text>
      </View>
    );
  }

  const typeLabel = hospital.type === "hospital" ? "Hôpital" : hospital.type === "clinic" ? "Clinique" : "Pharmacie";

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 8, backgroundColor: "#3b82f6" }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={8}>
          <Feather name="arrow-left" size={22} color="#fff" />
        </Pressable>
        <View style={styles.profileSection}>
          <View style={[styles.iconBg, { backgroundColor: "rgba(255,255,255,0.25)" }]}>
            <FontAwesome5 name="hospital" size={32} color="#fff" />
          </View>
          <Text style={styles.hospitalName}>{hospital.name}</Text>
          <Text style={styles.typeLabel}>{typeLabel}</Text>
          <RatingStars rating={hospital.rating} size={14} showCount={false} />
          {hospital.emergency && (
            <View style={styles.emergencyBadge}>
              <Text style={styles.emergencyText}>Service des Urgences 24h/24</Text>
            </View>
          )}
        </View>
      </View>

      <ScrollView
        style={styles.flex}
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 80 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Informations</Text>
          {[
            { icon: "map-pin" as const, label: hospital.address, sub: `${hospital.city}, ${hospital.wilaya}` },
            { icon: "phone" as const, label: hospital.phone },
            { icon: "map" as const, label: `${hospital.distance < 1 ? `${(hospital.distance * 1000).toFixed(0)} m` : `${hospital.distance.toFixed(1)} km`} de vous` },
          ].map((item, i) => (
            <View key={i} style={styles.infoRow}>
              <View style={[styles.infoIcon, { backgroundColor: "#3b82f620" }]}>
                <Feather name={item.icon} size={16} color="#3b82f6" />
              </View>
              <View>
                <Text style={[styles.infoMain, { color: colors.foreground }]}>{item.label}</Text>
                {item.sub && <Text style={[styles.infoSub, { color: colors.mutedForeground }]}>{item.sub}</Text>}
              </View>
            </View>
          ))}
        </View>

        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Spécialités</Text>
          <View style={styles.tagsRow}>
            {hospital.specialties.map((s) => (
              <View key={s} style={[styles.tag, { backgroundColor: "#3b82f615", borderColor: "#3b82f630" }]}>
                <Text style={[styles.tagText, { color: "#3b82f6" }]}>{s}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 8), backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <Pressable
          onPress={() => Linking.openURL(`tel:${hospital.phone.replace(/\s/g, "")}`)}
          style={[styles.footerBtn, { backgroundColor: colors.secondary, borderColor: colors.border }]}
        >
          <Feather name="phone" size={20} color={colors.primary} />
          <Text style={[styles.footerBtnText, { color: colors.primary }]}>Appeler</Text>
        </Pressable>
        <Pressable
          onPress={() => Linking.openURL(`https://www.google.com/maps?q=${hospital.lat},${hospital.lng}`)}
          style={[styles.footerBtnPrimary, { backgroundColor: "#3b82f6" }]}
        >
          <Feather name="map" size={20} color="#fff" />
          <Text style={styles.footerBtnPrimaryText}>Itinéraire</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 24 },
  backBtn: { padding: 4, marginBottom: 12 },
  profileSection: { alignItems: "center", gap: 6 },
  iconBg: { width: 80, height: 80, borderRadius: 20, alignItems: "center", justifyContent: "center", marginBottom: 4 },
  hospitalName: { fontSize: 22, fontWeight: "700", color: "#fff", textAlign: "center" },
  typeLabel: { fontSize: 14, color: "rgba(255,255,255,0.85)" },
  emergencyBadge: { backgroundColor: "rgba(255,255,255,0.2)", paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, marginTop: 4 },
  emergencyText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  scroll: { padding: 16, gap: 12 },
  section: { borderRadius: 14, borderWidth: 1, padding: 14, gap: 10 },
  sectionTitle: { fontSize: 16, fontWeight: "700", marginBottom: 4 },
  infoRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  infoIcon: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  infoMain: { fontSize: 14, fontWeight: "500" },
  infoSub: { fontSize: 12, marginTop: 1 },
  tagsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1 },
  tagText: { fontSize: 12, fontWeight: "600" },
  footer: { flexDirection: "row", gap: 10, padding: 16, borderTopWidth: 1 },
  footerBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 14, borderRadius: 12, borderWidth: 1 },
  footerBtnText: { fontSize: 14, fontWeight: "600" },
  footerBtnPrimary: { flex: 2, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 14, borderRadius: 12 },
  footerBtnPrimaryText: { color: "#fff", fontSize: 14, fontWeight: "700" },
});
