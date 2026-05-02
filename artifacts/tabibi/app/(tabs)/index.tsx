import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { DoctorCard } from "@/components/DoctorCard";
import { HospitalCard } from "@/components/HospitalCard";
import { LabCard } from "@/components/LabCard";
import { SearchBar } from "@/components/SearchBar";
import type { Specialty } from "@/constants/data";
import { SPECIALTIES, WILAYAS } from "@/constants/data";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

type Tab = "doctors" | "hospitals" | "labs";

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { userProfile, doctors, hospitals, labs, location } = useApp();
  const [activeTab, setActiveTab] = useState<Tab>("doctors");
  const [search, setSearch] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [selectedWilaya, setSelectedWilaya] = useState<number | null>(null);

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const filteredDoctors = doctors
    .filter((d) => (search ? d.name.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase()) : true))
    .filter((d) => selectedWilaya ? d.wilayaCode === selectedWilaya : true);
  const filteredHospitals = hospitals
    .filter((h) => (search ? h.name.toLowerCase().includes(search.toLowerCase()) : true))
    .filter((h) => selectedWilaya ? h.wilayaCode === selectedWilaya : true);
  const filteredLabs = labs
    .filter((l) => (search ? l.name.toLowerCase().includes(search.toLowerCase()) : true))
    .filter((l) => selectedWilaya ? l.wilayaCode === selectedWilaya : true);

  const wilayasWithDoctors = WILAYAS.filter((w) => doctors.some((d) => d.wilayaCode === w.code))
    .sort((a, b) => a.name.localeCompare(b.name));

  function handleRefresh() {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }

  function handleTabChange(tab: Tab) {
    Haptics.selectionAsync();
    setActiveTab(tab);
  }

  const tabs: { id: Tab; label: string; icon: keyof typeof Feather.glyphMap }[] = [
    { id: "doctors", label: "Médecins", icon: "user" },
    { id: "hospitals", label: "Hôpitaux", icon: "home" },
    { id: "labs", label: "Labos", icon: "activity" },
  ];

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <View style={[styles.topHeader, { backgroundColor: colors.primary, paddingTop: topPad + 12 }]}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>
              Bonjour{userProfile ? `, ${userProfile.firstName}` : ""} 
            </Text>
            <View style={styles.locationRow}>
              <Feather name="map-pin" size={12} color="rgba(255,255,255,0.8)" />
              <Text style={styles.locationText}>
                {location ? `${location.city}, ${location.wilaya}` : "Alger, Algérie"}
              </Text>
            </View>
          </View>
          <Pressable
            onPress={() => router.push("/appointments")}
            style={[styles.notifBtn, { backgroundColor: "rgba(255,255,255,0.2)" }]}
          >
            <Feather name="calendar" size={20} color="#fff" />
          </Pressable>
        </View>

        <Text style={styles.heroText}>Trouvez votre médecin</Text>
        <Text style={styles.heroSub}>
          {selectedWilaya
            ? `Wilaya ${String(selectedWilaya).padStart(2, "0")} — ${WILAYAS.find((w) => w.code === selectedWilaya)?.name}`
            : "58 wilayas · Toute l'Algérie"}
        </Text>

        <View style={styles.searchContainer}>
          <SearchBar
            value={search}
            onChangeText={setSearch}
            placeholder="Rechercher médecin, spécialité..."
          />
        </View>
      </View>

      <ScrollView
        style={styles.flex}
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 20) }]}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={colors.primary} />}
      >
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Wilayas</Text>
            <Pressable onPress={() => router.push("/search")}>
              <Text style={[styles.seeAll, { color: colors.primary }]}>Rechercher</Text>
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.wilayaRow}>
            <Pressable
              onPress={() => { setSelectedWilaya(null); Haptics.selectionAsync(); }}
              style={[styles.wilayaChip, { backgroundColor: !selectedWilaya ? colors.primary : colors.card, borderColor: !selectedWilaya ? colors.primary : colors.border }]}
            >
              <Text style={[styles.wilayaChipText, { color: !selectedWilaya ? "#fff" : colors.foreground }]}>🇩🇿 Tous</Text>
            </Pressable>
            {wilayasWithDoctors.map((w) => (
              <Pressable
                key={w.code}
                onPress={() => { setSelectedWilaya(selectedWilaya === w.code ? null : w.code); Haptics.selectionAsync(); }}
                style={[styles.wilayaChip, { backgroundColor: selectedWilaya === w.code ? colors.primary : colors.card, borderColor: selectedWilaya === w.code ? colors.primary : colors.border }]}
              >
                <Text style={[styles.wilayaCodeLabel, { color: selectedWilaya === w.code ? "rgba(255,255,255,0.75)" : colors.mutedForeground }]}>
                  {String(w.code).padStart(2, "0")}
                </Text>
                <Text style={[styles.wilayaChipText, { color: selectedWilaya === w.code ? "#fff" : colors.foreground }]}>{w.name}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Spécialités</Text>
            <Pressable onPress={() => router.push("/specialties")}>
              <Text style={[styles.seeAll, { color: colors.primary }]}>Voir tout</Text>
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.specialtiesRow}>
            {SPECIALTIES.slice(0, 8).map((s: Specialty) => (
              <Pressable
                key={s.id}
                onPress={() => router.push({ pathname: "/search", params: { specialty: s.id } })}
                style={({ pressed }) => [
                  styles.specialtyChip,
                  { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.8 : 1 },
                ]}
              >
                <View style={[styles.specialtyIcon, { backgroundColor: s.color + "20" }]}>
                  <Feather name="user" size={18} color={s.color} />
                </View>
                <Text style={[styles.specialtyLabel, { color: colors.foreground }]} numberOfLines={2}>
                  {s.nameAr}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View style={[styles.tabRow, { borderColor: colors.border }]}>
          {tabs.map((t) => (
            <Pressable
              key={t.id}
              onPress={() => handleTabChange(t.id)}
              style={[
                styles.tab,
                activeTab === t.id && { borderBottomColor: colors.primary, borderBottomWidth: 2 },
              ]}
            >
              <Feather name={t.icon} size={16} color={activeTab === t.id ? colors.primary : colors.mutedForeground} />
              <Text style={[styles.tabLabel, { color: activeTab === t.id ? colors.primary : colors.mutedForeground }]}>
                {t.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              {activeTab === "doctors" ? "Médecins proches" : activeTab === "hospitals" ? "Établissements" : "Laboratoires"}
            </Text>
            <Pressable onPress={() => router.push({ pathname: "/search", params: { tab: activeTab } })}>
              <Text style={[styles.seeAll, { color: colors.primary }]}>Voir tout</Text>
            </Pressable>
          </View>

          {activeTab === "doctors" &&
            filteredDoctors.map((d) => <DoctorCard key={d.id} doctor={d} />)}
          {activeTab === "hospitals" &&
            filteredHospitals.map((h) => <HospitalCard key={h.id} hospital={h} />)}
          {activeTab === "labs" &&
            filteredLabs.map((l) => <LabCard key={l.id} lab={l} />)}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  topHeader: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  greeting: { fontSize: 13, color: "rgba(255,255,255,0.8)" },
  locationRow: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 2 },
  locationText: { fontSize: 12, color: "rgba(255,255,255,0.8)" },
  notifBtn: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  heroText: { fontSize: 24, fontWeight: "700", color: "#fff", marginBottom: 4 },
  heroSub: { fontSize: 13, color: "rgba(255,255,255,0.8)", marginBottom: 16 },
  searchContainer: { backgroundColor: "#fff", borderRadius: 14, overflow: "hidden" },
  scroll: { paddingHorizontal: 16, paddingTop: 16 },
  section: { marginBottom: 20 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: "600" },
  seeAll: { fontSize: 13, fontWeight: "500" },
  specialtiesRow: { gap: 10, paddingRight: 4 },
  specialtyChip: {
    alignItems: "center",
    width: 82,
    padding: 10,
    borderRadius: 14,
    borderWidth: 1,
    gap: 6,
  },
  specialtyIcon: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  specialtyLabel: { fontSize: 11, textAlign: "center", fontWeight: "500" },
  tabRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    marginBottom: 16,
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  tab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  tabLabel: { fontSize: 13, fontWeight: "600" },
  wilayaRow: { gap: 8, paddingRight: 4 },
  wilayaChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  wilayaCodeLabel: { fontSize: 9, fontWeight: "700" },
  wilayaChipText: { fontSize: 12, fontWeight: "600" },
});
