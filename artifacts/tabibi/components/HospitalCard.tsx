import { Feather, FontAwesome5 } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Hospital } from "@/constants/data";
import { useColors } from "@/hooks/useColors";
import { RatingStars } from "./RatingStars";

interface Props {
  hospital: Hospital;
}

export function HospitalCard({ hospital }: Props) {
  const colors = useColors();
  const router = useRouter();

  const iconName = hospital.type === "hospital" ? "hospital" : hospital.type === "clinic" ? "clinic-medical" : "pills";
  const typeLabel = hospital.type === "hospital" ? "Hôpital" : hospital.type === "clinic" ? "Clinique" : "Pharmacie";

  return (
    <Pressable
      onPress={() => router.push({ pathname: "/hospital/[id]", params: { id: hospital.id } })}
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
      <View style={[styles.iconBg, { backgroundColor: "#3b82f620" }]}>
        <FontAwesome5 name={iconName} size={22} color="#3b82f6" />
      </View>

      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>
            {hospital.name}
          </Text>
          {hospital.emergency && (
            <View style={[styles.emergencyBadge, { backgroundColor: "#ef444420" }]}>
              <Text style={[styles.emergencyText, { color: "#ef4444" }]}>Urgences</Text>
            </View>
          )}
        </View>

        <Text style={[styles.type, { color: "#3b82f6" }]}>{typeLabel}</Text>

        <RatingStars rating={hospital.rating} size={11} showCount={false} />

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Feather name="map-pin" size={11} color={colors.mutedForeground} />
            <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
              {hospital.distance < 1 ? `${(hospital.distance * 1000).toFixed(0)}m` : `${hospital.distance.toFixed(1)}km`}
            </Text>
          </View>
          <Text style={[styles.metaText, { color: colors.mutedForeground }]}>{hospital.city}</Text>
        </View>

        <Text style={[styles.specialties, { color: colors.mutedForeground }]} numberOfLines={1}>
          {hospital.specialties.join(" · ")}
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
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    flex: 1,
  },
  type: {
    fontSize: 12,
    fontWeight: "500",
  },
  emergencyBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 20,
  },
  emergencyText: {
    fontSize: 10,
    fontWeight: "700",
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
  specialties: {
    fontSize: 11,
    marginTop: 2,
  },
});
