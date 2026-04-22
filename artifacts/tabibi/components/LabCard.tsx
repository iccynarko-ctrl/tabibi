import { Feather, FontAwesome5 } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Lab } from "@/constants/data";
import { LAB_CATEGORIES } from "@/constants/data";
import { useColors } from "@/hooks/useColors";
import { RatingStars } from "./RatingStars";

interface Props {
  lab: Lab;
}

export function LabCard({ lab }: Props) {
  const colors = useColors();
  const router = useRouter();
  const cat = LAB_CATEGORIES.find((c) => c.id === lab.category);

  return (
    <Pressable
      onPress={() => router.push({ pathname: "/lab/[id]", params: { id: lab.id } })}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.92 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
    >
      <View style={[styles.iconBg, { backgroundColor: (cat?.color ?? "#10b981") + "20" }]}>
        <FontAwesome5 name="flask" size={22} color={cat?.color ?? "#10b981"} />
      </View>

      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>
          {lab.name}
        </Text>

        <Text style={[styles.category, { color: cat?.color ?? "#10b981" }]}>
          {cat?.name ?? lab.category}
        </Text>

        <RatingStars rating={lab.rating} size={11} showCount={false} />

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Feather name="map-pin" size={11} color={colors.mutedForeground} />
            <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
              {lab.distance < 1 ? `${(lab.distance * 1000).toFixed(0)}m` : `${lab.distance.toFixed(1)}km`}
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Feather name="clock" size={11} color={colors.mutedForeground} />
            <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
              {lab.openingTime} – {lab.closingTime}
            </Text>
          </View>
        </View>

        <Text style={[styles.services, { color: colors.mutedForeground }]} numberOfLines={1}>
          {lab.services.join(" · ")}
        </Text>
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
  iconBg: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  info: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
  },
  category: {
    fontSize: 12,
    fontWeight: "500",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  metaText: {
    fontSize: 11,
  },
  services: {
    fontSize: 11,
    marginTop: 2,
  },
});
