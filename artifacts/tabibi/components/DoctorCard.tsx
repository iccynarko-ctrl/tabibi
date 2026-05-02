import { Feather, FontAwesome } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Doctor } from "@/constants/data";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";
import { RatingStars } from "./RatingStars";

interface Props {
  doctor: Doctor;
  compact?: boolean;
}

export function DoctorCard({ doctor, compact = false }: Props) {
  const colors = useColors();
  const router = useRouter();
  const { favorites, toggleFavorite } = useApp();
  const isFav = favorites.includes(doctor.id);

  function handlePress() {
    router.push({ pathname: "/doctor/[id]", params: { id: doctor.id } });
  }

  function handleFav() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleFavorite(doctor.id);
  }

  const initials = doctor.name.replace("Dr. ", "").split(" ").map((n) => n[0]).join("").slice(0, 2);

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.92 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
        compact && styles.cardCompact,
      ]}
    >
      <View style={[styles.avatar, { backgroundColor: colors.primary + "20" }]}>
        <Text style={[styles.initials, { color: colors.primary }]}>{initials}</Text>
      </View>

      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>
            {doctor.name}
          </Text>
          <Pressable onPress={handleFav} hitSlop={8}>
            <FontAwesome name={isFav ? "heart" : "heart-o"} size={16} color={isFav ? "#ef4444" : colors.mutedForeground} />
          </Pressable>
        </View>

        <Text style={[styles.specialty, { color: colors.primary }]}>{doctor.specialty}</Text>

        <RatingStars rating={doctor.rating} reviewCount={doctor.reviewCount} size={11} />

        <View style={styles.metaItem}>
          <Feather name="map-pin" size={11} color={colors.mutedForeground} />
          <Text style={[styles.metaText, { color: colors.mutedForeground }]} numberOfLines={1}>
            {doctor.city}, W.{String(doctor.wilayaCode).padStart(2, "0")} {doctor.wilaya}
          </Text>
        </View>

        <View style={styles.meta}>
          <View style={styles.metaItem}>
            <Feather name="navigation" size={11} color={colors.mutedForeground} />
            <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
              {doctor.distance < 1 ? `${(doctor.distance * 1000).toFixed(0)}m` : `${doctor.distance.toFixed(1)}km`}
            </Text>
          </View>

          <View style={styles.metaItem}>
            <Feather name="briefcase" size={11} color={colors.mutedForeground} />
            <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
              {doctor.sector === "private" ? "Privé" : "Public"}
            </Text>
          </View>

          <View style={[styles.badge, { backgroundColor: doctor.available ? "#10b98120" : "#ef444420" }]}>
            <Text style={[styles.badgeText, { color: doctor.available ? "#10b981" : "#ef4444" }]}>
              {doctor.available ? "Disponible" : "Indisponible"}
            </Text>
          </View>
        </View>

        {!compact && (
          <Text style={[styles.price, { color: colors.foreground }]}>
            Consultation: {doctor.price.toLocaleString()} DA
          </Text>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardCompact: {
    padding: 10,
    marginBottom: 8,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  initials: {
    fontSize: 20,
    fontWeight: "700",
  },
  info: {
    flex: 1,
    gap: 3,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    flex: 1,
    marginRight: 8,
  },
  specialty: {
    fontSize: 12,
    fontWeight: "500",
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 2,
    flexWrap: "wrap",
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  metaText: {
    fontSize: 11,
  },
  badge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "600",
  },
  price: {
    fontSize: 12,
    fontWeight: "500",
    marginTop: 2,
  },
});
