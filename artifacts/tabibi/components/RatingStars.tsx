import { FontAwesome } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

interface Props {
  rating: number;
  reviewCount?: number;
  size?: number;
  showCount?: boolean;
}

export function RatingStars({ rating, reviewCount, size = 12, showCount = true }: Props) {
  const colors = useColors();
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <View style={styles.container}>
      {Array.from({ length: fullStars }).map((_, i) => (
        <FontAwesome key={`full-${i}`} name="star" size={size} color="#f59e0b" />
      ))}
      {hasHalf && <FontAwesome name="star-half-o" size={size} color="#f59e0b" />}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <FontAwesome key={`empty-${i}`} name="star-o" size={size} color="#f59e0b" />
      ))}
      {showCount && reviewCount !== undefined && (
        <Text style={[styles.count, { color: colors.mutedForeground, fontSize: size }]}>
          {" "}({reviewCount})
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  count: {
    marginLeft: 2,
  },
});
