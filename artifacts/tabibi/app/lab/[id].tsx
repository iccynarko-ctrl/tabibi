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
import { LAB_CATEGORIES, MOCK_LABS } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export default function LabDetailScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const lab = MOCK_LABS.find((l) => l.id === id);
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  if (!lab) {
    return (
      <View style={[styles.flex, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.foreground, padding: 20 }}>Laboratoire introuvable</Text>
      </View>
    );
  }

  const cat = LAB_CATEGORIES.find((c) => c.id === lab.category);
  const catColor = cat?.color ?? "#10b981";

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 8, backgroundColor: catColor }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={8}>
          <Feather name="arrow-left" size={22} color="#fff" />
        </Pressable>
        <View style={styles.profileSection}>
          <View style={[styles.iconBg, { backgroundColor: "rgba(255,255,255,0.25)" }]}>
            <FontAwesome5 name="flask" size={32} color="#fff" />
          </View>
          <Text style={styles.labName}>{lab.name}</Text>
          <Text style={styles.catName}>{cat?.name ?? lab.category}</Text>
          <RatingStars rating={lab.rating} size={14} showCount={false} />
        </View>
      </View>

      <ScrollView
        style={styles.flex}
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 80 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsRow}>
          {[
            { label: "Ouverture", value: lab.openingTime, icon: "clock" as const },
            { label: "Fermeture", value: lab.closingTime, icon: "clock" as const },
            { label: "Distance", value: `${lab.distance < 1 ? `${(lab.distance * 1000).toFixed(0)}m` : `${lab.distance.toFixed(1)}km`}`, icon: "map-pin" as const },
          ].map((s) => (
            <View key={s.label} style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Feather name={s.icon} size={16} color={catColor} />
              <Text style={[styles.statValue, { color: colors.foreground }]}>{s.value}</Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{s.label}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Informations</Text>
          {[
            { icon: "map-pin" as const, label: lab.address, sub: `${lab.city}, ${lab.wilaya}` },
            { icon: "phone" as const, label: lab.phone },
          ].map((item, i) => (
            <View key={i} style={styles.infoRow}>
              <View style={[styles.infoIcon, { backgroundColor: catColor + "20" }]}>
                <Feather name={item.icon} size={16} color={catColor} />
              </View>
              <View>
                <Text style={[styles.infoMain, { color: colors.foreground }]}>{item.label}</Text>
                {item.sub && <Text style={[styles.infoSub, { color: colors.mutedForeground }]}>{item.sub}</Text>}
              </View>
            </View>
          ))}
        </View>

        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Analyses disponibles</Text>
          <View style={styles.servicesList}>
            {lab.services.map((s) => (
              <View key={s} style={[styles.serviceItem, { borderBottomColor: colors.border }]}>
                <View style={[styles.serviceDot, { backgroundColor: catColor }]} />
                <Text style={[styles.serviceText, { color: colors.foreground }]}>{s}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 8), backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <Pressable
          onPress={() => Linking.openURL(`tel:${lab.phone.replace(/\s/g, "")}`)}
          style={[styles.footerBtn, { backgroundColor: colors.secondary, borderColor: colors.border }]}
        >
          <Feather name="phone" size={20} color={colors.primary} />
          <Text style={[styles.footerBtnText, { color: colors.primary }]}>Appeler</Text>
        </Pressable>
        <Pressable
          onPress={() => Linking.openURL(`https://www.google.com/maps?q=${lab.lat},${lab.lng}`)}
          style={[styles.footerBtnPrimary, { backgroundColor: catColor }]}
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
  labName: { fontSize: 22, fontWeight: "700", color: "#fff", textAlign: "center" },
  catName: { fontSize: 14, color: "rgba(255,255,255,0.85)" },
  scroll: { padding: 16, gap: 12 },
  statsRow: { flexDirection: "row", gap: 10 },
  statCard: { flex: 1, alignItems: "center", padding: 12, borderRadius: 14, borderWidth: 1, gap: 4 },
  statValue: { fontSize: 13, fontWeight: "700", textAlign: "center" },
  statLabel: { fontSize: 11, textAlign: "center" },
  section: { borderRadius: 14, borderWidth: 1, padding: 14, gap: 10 },
  sectionTitle: { fontSize: 16, fontWeight: "700", marginBottom: 4 },
  infoRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  infoIcon: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  infoMain: { fontSize: 14, fontWeight: "500" },
  infoSub: { fontSize: 12, marginTop: 1 },
  servicesList: { gap: 0 },
  serviceItem: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10, borderBottomWidth: 1 },
  serviceDot: { width: 8, height: 8, borderRadius: 4 },
  serviceText: { fontSize: 14 },
  footer: { flexDirection: "row", gap: 10, padding: 16, borderTopWidth: 1 },
  footerBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 14, borderRadius: 12, borderWidth: 1 },
  footerBtnText: { fontSize: 14, fontWeight: "600" },
  footerBtnPrimary: { flex: 2, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 14, borderRadius: 12 },
  footerBtnPrimaryText: { color: "#fff", fontSize: 14, fontWeight: "700" },
});
