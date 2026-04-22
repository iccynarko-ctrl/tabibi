import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Platform,
  Pressable,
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
import { SPECIALTIES } from "@/constants/data";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

type SortBy = "distance" | "rating" | "name";

export default function SearchScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ specialty?: string; tab?: string }>();
  const { doctors, hospitals, labs } = useApp();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState(params.tab ?? "doctors");
  const [sortBy, setSortBy] = useState<SortBy>("distance");
  const [selectedSpecialty, setSelectedSpecialty] = useState(params.specialty ?? "all");

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const filteredDoctors = useMemo(() => {
    let result = doctors;
    if (search) {
      result = result.filter(
        (d) =>
          d.name.toLowerCase().includes(search.toLowerCase()) ||
          d.specialty.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (selectedSpecialty !== "all") {
      const spec = SPECIALTIES.find((s) => s.id === selectedSpecialty);
      if (spec) result = result.filter((d) => d.specialty.toLowerCase().includes(spec.name.toLowerCase()));
    }
    if (sortBy === "distance") result = [...result].sort((a, b) => a.distance - b.distance);
    else if (sortBy === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
    else result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [doctors, search, selectedSpecialty, sortBy]);

  const filteredHospitals = useMemo(() => {
    let result = hospitals;
    if (search) result = result.filter((h) => h.name.toLowerCase().includes(search.toLowerCase()));
    if (sortBy === "distance") result = [...result].sort((a, b) => a.distance - b.distance);
    else if (sortBy === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [hospitals, search, sortBy]);

  const filteredLabs = useMemo(() => {
    let result = labs;
    if (search) result = result.filter((l) => l.name.toLowerCase().includes(search.toLowerCase()));
    if (sortBy === "distance") result = [...result].sort((a, b) => a.distance - b.distance);
    else if (sortBy === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [labs, search, sortBy]);

  const tabs = [
    { id: "doctors", label: "Médecins", count: filteredDoctors.length },
    { id: "hospitals", label: "Hôpitaux", count: filteredHospitals.length },
    { id: "labs", label: "Labos", count: filteredLabs.length },
  ];

  const sorts: { id: SortBy; label: string }[] = [
    { id: "distance", label: "Distance" },
    { id: "rating", label: "Note" },
    { id: "name", label: "Nom" },
  ];

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 8, backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <View style={styles.headerRow}>
          <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={8}>
            <Feather name="arrow-left" size={22} color={colors.foreground} />
          </Pressable>
          <View style={styles.searchWrap}>
            <SearchBar
              value={search}
              onChangeText={setSearch}
              placeholder="Rechercher..."
            />
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.specialtyRow}>
          <Pressable
            onPress={() => setSelectedSpecialty("all")}
            style={[
              styles.specialtyChip,
              {
                backgroundColor: selectedSpecialty === "all" ? colors.primary : colors.muted,
                borderColor: selectedSpecialty === "all" ? colors.primary : colors.border,
              },
            ]}
          >
            <Text style={[styles.chipText, { color: selectedSpecialty === "all" ? "#fff" : colors.mutedForeground }]}>
              Tous
            </Text>
          </Pressable>
          {SPECIALTIES.map((s) => (
            <Pressable
              key={s.id}
              onPress={() => setSelectedSpecialty(s.id)}
              style={[
                styles.specialtyChip,
                {
                  backgroundColor: selectedSpecialty === s.id ? colors.primary : colors.muted,
                  borderColor: selectedSpecialty === s.id ? colors.primary : colors.border,
                },
              ]}
            >
              <Text style={[styles.chipText, { color: selectedSpecialty === s.id ? "#fff" : colors.mutedForeground }]}>
                {s.nameAr}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.tabRow}>
          {tabs.map((t) => (
            <Pressable
              key={t.id}
              onPress={() => setActiveTab(t.id)}
              style={[
                styles.tab,
                activeTab === t.id && { borderBottomColor: colors.primary, borderBottomWidth: 2 },
              ]}
            >
              <Text style={[styles.tabLabel, { color: activeTab === t.id ? colors.primary : colors.mutedForeground }]}>
                {t.label}
              </Text>
              <View style={[styles.tabBadge, { backgroundColor: activeTab === t.id ? colors.primary : colors.muted }]}>
                <Text style={[styles.tabBadgeText, { color: activeTab === t.id ? "#fff" : colors.mutedForeground }]}>
                  {t.count}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={[styles.sortRow, { borderBottomColor: colors.border, backgroundColor: colors.background }]}>
        <Text style={[styles.sortLabel, { color: colors.mutedForeground }]}>Trier par:</Text>
        {sorts.map((s) => (
          <Pressable
            key={s.id}
            onPress={() => setSortBy(s.id)}
            style={[
              styles.sortChip,
              {
                backgroundColor: sortBy === s.id ? colors.primary + "20" : "transparent",
                borderColor: sortBy === s.id ? colors.primary : colors.border,
              },
            ]}
          >
            <Text style={[styles.sortChipText, { color: sortBy === s.id ? colors.primary : colors.mutedForeground }]}>
              {s.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView
        style={styles.flex}
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 20) }]}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === "doctors" && filteredDoctors.map((d) => <DoctorCard key={d.id} doctor={d} />)}
        {activeTab === "hospitals" && filteredHospitals.map((h) => <HospitalCard key={h.id} hospital={h} />)}
        {activeTab === "labs" && filteredLabs.map((l) => <LabCard key={l.id} lab={l} />)}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: { paddingBottom: 0, borderBottomWidth: 1 },
  headerRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 14, paddingBottom: 10 },
  backBtn: { padding: 4 },
  searchWrap: { flex: 1 },
  specialtyRow: { paddingHorizontal: 14, paddingBottom: 10, gap: 8 },
  specialtyChip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1 },
  chipText: { fontSize: 12, fontWeight: "600" },
  tabRow: { flexDirection: "row" },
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
  tabBadge: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 20 },
  tabBadgeText: { fontSize: 11, fontWeight: "700" },
  sortRow: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1 },
  sortLabel: { fontSize: 12 },
  sortChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1 },
  sortChipText: { fontSize: 12, fontWeight: "600" },
  scroll: { padding: 16 },
});
