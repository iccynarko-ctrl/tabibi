import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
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
import { SPECIALTIES, WILAYAS } from "@/constants/data";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

type SortBy = "distance" | "rating" | "name";

export default function SearchScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ specialty?: string; tab?: string; wilaya?: string }>();
  const { doctors, hospitals, labs } = useApp();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState(params.tab ?? "doctors");
  const [sortBy, setSortBy] = useState<SortBy>("distance");
  const [selectedSpecialty, setSelectedSpecialty] = useState(params.specialty ?? "all");
  const [selectedWilaya, setSelectedWilaya] = useState(params.wilaya ?? "all");
  const [showWilayaFilter, setShowWilayaFilter] = useState(false);

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const wilayasInData = useMemo(() => {
    const codes = new Set(doctors.map((d) => d.wilayaCode));
    return WILAYAS.filter((w) => codes.has(w.code)).sort((a, b) => a.name.localeCompare(b.name));
  }, [doctors]);

  const filteredDoctors = useMemo(() => {
    let result = doctors;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.specialty.toLowerCase().includes(q) ||
          d.city.toLowerCase().includes(q) ||
          d.wilaya.toLowerCase().includes(q)
      );
    }
    if (selectedSpecialty !== "all") {
      result = result.filter((d) => d.specialtyId === selectedSpecialty);
    }
    if (selectedWilaya !== "all") {
      result = result.filter((d) => d.wilayaCode === Number(selectedWilaya));
    }
    if (sortBy === "distance") result = [...result].sort((a, b) => a.distance - b.distance);
    else if (sortBy === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
    else result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [doctors, search, selectedSpecialty, selectedWilaya, sortBy]);

  const filteredHospitals = useMemo(() => {
    let result = hospitals;
    if (search) result = result.filter((h) => h.name.toLowerCase().includes(search.toLowerCase()) || h.wilaya.toLowerCase().includes(search.toLowerCase()));
    if (selectedWilaya !== "all") result = result.filter((h) => h.wilayaCode === Number(selectedWilaya));
    if (sortBy === "distance") result = [...result].sort((a, b) => a.distance - b.distance);
    else if (sortBy === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [hospitals, search, selectedWilaya, sortBy]);

  const filteredLabs = useMemo(() => {
    let result = labs;
    if (search) result = result.filter((l) => l.name.toLowerCase().includes(search.toLowerCase()) || l.wilaya.toLowerCase().includes(search.toLowerCase()));
    if (selectedWilaya !== "all") result = result.filter((l) => l.wilayaCode === Number(selectedWilaya));
    if (sortBy === "distance") result = [...result].sort((a, b) => a.distance - b.distance);
    else if (sortBy === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [labs, search, selectedWilaya, sortBy]);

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

  const selectedWilayaName = selectedWilaya === "all"
    ? "Toutes les wilayas"
    : WILAYAS.find((w) => w.code === Number(selectedWilaya))?.name ?? "Wilaya";

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 8, backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <View style={styles.headerRow}>
          <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={8}>
            <Feather name="arrow-left" size={22} color={colors.foreground} />
          </Pressable>
          <View style={styles.searchWrap}>
            <SearchBar value={search} onChangeText={setSearch} placeholder="Médecin, spécialité, ville..." />
          </View>
        </View>

        <View style={styles.filterRowOuter}>
          <Pressable
            onPress={() => { setShowWilayaFilter(!showWilayaFilter); Haptics.selectionAsync(); }}
            style={[styles.wilayaBtn, { backgroundColor: selectedWilaya !== "all" ? colors.primary : colors.muted, borderColor: selectedWilaya !== "all" ? colors.primary : colors.border }]}
          >
            <Feather name="map-pin" size={13} color={selectedWilaya !== "all" ? "#fff" : colors.mutedForeground} />
            <Text style={[styles.wilayaBtnText, { color: selectedWilaya !== "all" ? "#fff" : colors.mutedForeground }]} numberOfLines={1}>
              {selectedWilayaName}
            </Text>
            <Feather name={showWilayaFilter ? "chevron-up" : "chevron-down"} size={13} color={selectedWilaya !== "all" ? "#fff" : colors.mutedForeground} />
          </Pressable>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.specialtyRow}>
            <Pressable
              onPress={() => setSelectedSpecialty("all")}
              style={[styles.chipSmall, { backgroundColor: selectedSpecialty === "all" ? colors.primary : colors.muted, borderColor: selectedSpecialty === "all" ? colors.primary : colors.border }]}
            >
              <Text style={[styles.chipSmallText, { color: selectedSpecialty === "all" ? "#fff" : colors.mutedForeground }]}>Tous</Text>
            </Pressable>
            {SPECIALTIES.map((s) => (
              <Pressable
                key={s.id}
                onPress={() => setSelectedSpecialty(s.id)}
                style={[styles.chipSmall, { backgroundColor: selectedSpecialty === s.id ? colors.primary : colors.muted, borderColor: selectedSpecialty === s.id ? colors.primary : colors.border }]}
              >
                <Text style={[styles.chipSmallText, { color: selectedSpecialty === s.id ? "#fff" : colors.mutedForeground }]}>{s.nameAr}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {showWilayaFilter && (
          <View style={[styles.wilayaDropdown, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <ScrollView style={{ maxHeight: 220 }} showsVerticalScrollIndicator={false}>
              <Pressable
                onPress={() => { setSelectedWilaya("all"); setShowWilayaFilter(false); Haptics.selectionAsync(); }}
                style={[styles.wilayaItem, { borderBottomColor: colors.border }]}
              >
                <Text style={[styles.wilayaItemText, { color: selectedWilaya === "all" ? colors.primary : colors.foreground, fontWeight: selectedWilaya === "all" ? "700" : "400" }]}>
                  Toutes les wilayas
                </Text>
                {selectedWilaya === "all" && <Feather name="check" size={14} color={colors.primary} />}
              </Pressable>
              {wilayasInData.map((w) => (
                <Pressable
                  key={w.code}
                  onPress={() => { setSelectedWilaya(String(w.code)); setShowWilayaFilter(false); Haptics.selectionAsync(); }}
                  style={[styles.wilayaItem, { borderBottomColor: colors.border }]}
                >
                  <View style={styles.wilayaItemInner}>
                    <View style={[styles.wilayaCodeBadge, { backgroundColor: selectedWilaya === String(w.code) ? colors.primary : colors.muted }]}>
                      <Text style={[styles.wilayaCode, { color: selectedWilaya === String(w.code) ? "#fff" : colors.mutedForeground }]}>
                        {String(w.code).padStart(2, "0")}
                      </Text>
                    </View>
                    <Text style={[styles.wilayaItemText, { color: selectedWilaya === String(w.code) ? colors.primary : colors.foreground, fontWeight: selectedWilaya === String(w.code) ? "700" : "400" }]}>
                      {w.name}
                    </Text>
                  </View>
                  {selectedWilaya === String(w.code) && <Feather name="check" size={14} color={colors.primary} />}
                </Pressable>
              ))}
            </ScrollView>
          </View>
        )}

        <View style={styles.tabRow}>
          {tabs.map((t) => (
            <Pressable
              key={t.id}
              onPress={() => { setActiveTab(t.id); Haptics.selectionAsync(); }}
              style={[styles.tab, activeTab === t.id && { borderBottomColor: colors.primary, borderBottomWidth: 2 }]}
            >
              <Text style={[styles.tabLabel, { color: activeTab === t.id ? colors.primary : colors.mutedForeground }]}>{t.label}</Text>
              <View style={[styles.tabBadge, { backgroundColor: activeTab === t.id ? colors.primary : colors.muted }]}>
                <Text style={[styles.tabBadgeText, { color: activeTab === t.id ? "#fff" : colors.mutedForeground }]}>{t.count}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={[styles.sortRow, { borderBottomColor: colors.border, backgroundColor: colors.background }]}>
        <Text style={[styles.sortLabel, { color: colors.mutedForeground }]}>Trier:</Text>
        {sorts.map((s) => (
          <Pressable
            key={s.id}
            onPress={() => setSortBy(s.id)}
            style={[styles.sortChip, { backgroundColor: sortBy === s.id ? colors.primary + "20" : "transparent", borderColor: sortBy === s.id ? colors.primary : colors.border }]}
          >
            <Text style={[styles.sortChipText, { color: sortBy === s.id ? colors.primary : colors.mutedForeground }]}>{s.label}</Text>
          </Pressable>
        ))}
        <Text style={[styles.resultCount, { color: colors.mutedForeground }]}>
          {activeTab === "doctors" ? filteredDoctors.length : activeTab === "hospitals" ? filteredHospitals.length : filteredLabs.length} résultats
        </Text>
      </View>

      <ScrollView
        style={styles.flex}
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 20) }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {activeTab === "doctors" && (
          filteredDoctors.length === 0
            ? <EmptyState message="Aucun médecin trouvé" sub="Essayez de modifier vos filtres" colors={colors} />
            : filteredDoctors.map((d) => <DoctorCard key={d.id} doctor={d} />)
        )}
        {activeTab === "hospitals" && (
          filteredHospitals.length === 0
            ? <EmptyState message="Aucun établissement trouvé" sub="Essayez de modifier vos filtres" colors={colors} />
            : filteredHospitals.map((h) => <HospitalCard key={h.id} hospital={h} />)
        )}
        {activeTab === "labs" && (
          filteredLabs.length === 0
            ? <EmptyState message="Aucun laboratoire trouvé" sub="Essayez de modifier vos filtres" colors={colors} />
            : filteredLabs.map((l) => <LabCard key={l.id} lab={l} />)
        )}
      </ScrollView>
    </View>
  );
}

function EmptyState({ message, sub, colors }: { message: string; sub: string; colors: ReturnType<typeof import("@/hooks/useColors").useColors> }) {
  return (
    <View style={emptyStyles.container}>
      <View style={[emptyStyles.icon, { backgroundColor: colors.muted }]}>
        <Feather name="search" size={32} color={colors.mutedForeground} />
      </View>
      <Text style={[emptyStyles.title, { color: colors.foreground }]}>{message}</Text>
      <Text style={[emptyStyles.sub, { color: colors.mutedForeground }]}>{sub}</Text>
    </View>
  );
}

const emptyStyles = StyleSheet.create({
  container: { alignItems: "center", paddingTop: 60, gap: 10 },
  icon: { width: 70, height: 70, borderRadius: 35, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 17, fontWeight: "600" },
  sub: { fontSize: 13, textAlign: "center", paddingHorizontal: 32 },
});

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: { paddingBottom: 0, borderBottomWidth: 1 },
  headerRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 14, paddingBottom: 10 },
  backBtn: { padding: 4 },
  searchWrap: { flex: 1 },
  filterRowOuter: { flexDirection: "row", alignItems: "center", gap: 8, paddingLeft: 14, paddingBottom: 10 },
  wilayaBtn: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 10, paddingVertical: 8, borderRadius: 20, borderWidth: 1, flexShrink: 0, maxWidth: 160 },
  wilayaBtnText: { fontSize: 11, fontWeight: "600", flex: 1 },
  specialtyRow: { gap: 7, paddingRight: 14 },
  chipSmall: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20, borderWidth: 1 },
  chipSmallText: { fontSize: 11, fontWeight: "600" },
  wilayaDropdown: { marginHorizontal: 14, marginBottom: 8, borderRadius: 12, borderWidth: 1, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.12, shadowRadius: 8, elevation: 6 },
  wilayaItem: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 14, paddingVertical: 11, borderBottomWidth: 1 },
  wilayaItemInner: { flexDirection: "row", alignItems: "center", gap: 10 },
  wilayaCodeBadge: { width: 28, height: 22, borderRadius: 6, alignItems: "center", justifyContent: "center" },
  wilayaCode: { fontSize: 10, fontWeight: "700" },
  wilayaItemText: { fontSize: 14 },
  tabRow: { flexDirection: "row" },
  tab: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 12, borderBottomWidth: 2, borderBottomColor: "transparent" },
  tabLabel: { fontSize: 13, fontWeight: "600" },
  tabBadge: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 20 },
  tabBadgeText: { fontSize: 11, fontWeight: "700" },
  sortRow: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1 },
  sortLabel: { fontSize: 12 },
  sortChip: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, borderWidth: 1 },
  sortChipText: { fontSize: 12, fontWeight: "600" },
  resultCount: { fontSize: 11, marginLeft: "auto" },
  scroll: { padding: 16 },
});
