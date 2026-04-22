import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React from "react";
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

import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { userProfile, appointments, favorites } = useApp();

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const initials = userProfile
    ? `${userProfile.firstName.charAt(0)}${userProfile.lastName.charAt(0)}`
    : "?";

  const confirmedApts = appointments.filter((a) => a.status === "confirmed").length;
  const pendingApts = appointments.filter((a) => a.status === "pending").length;

  function handleLogout() {
    Alert.alert("Déconnexion", "Voulez-vous vous déconnecter?", [
      { text: "Annuler", style: "cancel" },
      {
        text: "Déconnecter",
        style: "destructive",
        onPress: () => {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          router.replace("/onboarding");
        },
      },
    ]);
  }

  const menuItems = [
    {
      icon: "user" as const,
      label: "Informations personnelles",
      onPress: () => {},
      color: colors.primary,
    },
    {
      icon: "heart" as const,
      label: "Médecins favoris",
      value: `${favorites.length}`,
      onPress: () => {},
      color: "#ef4444",
    },
    {
      icon: "calendar" as const,
      label: "Mes rendez-vous",
      value: `${appointments.length}`,
      onPress: () => router.push("/(tabs)/appointments" as any),
      color: "#10b981",
    },
    {
      icon: "bell" as const,
      label: "Notifications",
      onPress: () => {},
      color: "#f59e0b",
    },
    {
      icon: "shield" as const,
      label: "Confidentialité",
      onPress: () => {},
      color: "#8b5cf6",
    },
    {
      icon: "help-circle" as const,
      label: "Aide & Support",
      onPress: () => {},
      color: "#64748b",
    },
  ];

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={[
          styles.scroll,
          {
            paddingTop: topPad + 16,
            paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 20),
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.profileCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={styles.initials}>{initials}</Text>
          </View>
          <Text style={[styles.name, { color: colors.foreground }]}>
            {userProfile ? `${userProfile.firstName} ${userProfile.lastName}` : "Utilisateur"}
          </Text>
          {userProfile && (
            <Text style={[styles.phone, { color: colors.mutedForeground }]}>{userProfile.phone}</Text>
          )}

          <View style={styles.stats}>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.primary }]}>{confirmedApts + pendingApts}</Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>RDV</Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.primary }]}>{favorites.length}</Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Favoris</Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.primary }]}>{userProfile?.age ?? "-"}</Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Ans</Text>
            </View>
          </View>
        </View>

        <View style={[styles.menuCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {menuItems.map((item, idx) => (
            <React.Fragment key={item.label}>
              <Pressable
                onPress={item.onPress}
                style={({ pressed }) => [styles.menuItem, { opacity: pressed ? 0.7 : 1 }]}
              >
                <View style={[styles.menuIcon, { backgroundColor: item.color + "15" }]}>
                  <Feather name={item.icon} size={18} color={item.color} />
                </View>
                <Text style={[styles.menuLabel, { color: colors.foreground }]}>{item.label}</Text>
                <View style={styles.menuRight}>
                  {item.value && (
                    <View style={[styles.badge, { backgroundColor: colors.primary + "20" }]}>
                      <Text style={[styles.badgeText, { color: colors.primary }]}>{item.value}</Text>
                    </View>
                  )}
                  <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
                </View>
              </Pressable>
              {idx < menuItems.length - 1 && (
                <View style={[styles.divider, { backgroundColor: colors.border }]} />
              )}
            </React.Fragment>
          ))}
        </View>

        <Pressable
          onPress={handleLogout}
          style={({ pressed }) => [
            styles.logoutBtn,
            { borderColor: "#ef4444", opacity: pressed ? 0.7 : 1 },
          ]}
        >
          <Feather name="log-out" size={18} color="#ef4444" />
          <Text style={styles.logoutText}>Déconnexion</Text>
        </Pressable>

        <Text style={[styles.version, { color: colors.mutedForeground }]}>Tabibi v1.0 · Algérie</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { paddingHorizontal: 16, gap: 16 },
  profileCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    alignItems: "center",
    gap: 8,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  initials: { fontSize: 28, fontWeight: "700", color: "#fff" },
  name: { fontSize: 20, fontWeight: "700" },
  phone: { fontSize: 14 },
  stats: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  statItem: { flex: 1, alignItems: "center", gap: 2 },
  statNumber: { fontSize: 22, fontWeight: "700" },
  statLabel: { fontSize: 12 },
  statDivider: { width: 1, height: 32 },
  menuCard: { borderRadius: 16, borderWidth: 1, overflow: "hidden" },
  menuItem: { flexDirection: "row", alignItems: "center", padding: 16, gap: 12 },
  menuIcon: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  menuLabel: { flex: 1, fontSize: 15, fontWeight: "500" },
  menuRight: { flexDirection: "row", alignItems: "center", gap: 8 },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  badgeText: { fontSize: 12, fontWeight: "600" },
  divider: { height: 1, marginLeft: 64 },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  logoutText: { fontSize: 15, fontWeight: "600", color: "#ef4444" },
  version: { textAlign: "center", fontSize: 12, paddingBottom: 8 },
});
