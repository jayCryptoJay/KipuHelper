import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";
import { STEP_GUIDES, StepGuide } from "@/constants/kipuContent";

const CATEGORIES = ["All", "Admissions", "Insurance", "Navigation", "Discharge"];

const ICON_COLORS: Record<string, string> = {
  Admissions: "#0A7EA4",
  Insurance: "#3B82F6",
  Navigation: "#8B5CF6",
  Discharge: "#10B981",
};

export default function GuidesScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = isDark ? Colors.dark : Colors.light;
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const filtered =
    selectedCategory === "All"
      ? STEP_GUIDES
      : STEP_GUIDES.filter((g) => g.category === selectedCategory);

  const renderGuide = ({ item }: { item: StepGuide }) => {
    const accent = ICON_COLORS[item.category] || colors.tint;
    return (
      <Pressable
        style={({ pressed }) => [
          styles.card,
          {
            backgroundColor: colors.card,
            opacity: pressed ? 0.75 : 1,
          },
        ]}
        onPress={() => router.push(`/guide/${item.id}`)}
      >
        <View style={[styles.iconBox, { backgroundColor: accent + "22" }]}>
          <Feather name={item.icon as any} size={22} color={accent} />
        </View>
        <View style={styles.cardContent}>
          <Text style={[styles.cardTitle, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
            {item.title}
          </Text>
          <Text
            numberOfLines={2}
            style={[styles.cardDesc, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}
          >
            {item.description}
          </Text>
          <View style={styles.cardMeta}>
            <View style={[styles.badge, { backgroundColor: accent + "18" }]}>
              <Text style={[styles.badgeText, { color: accent, fontFamily: "Inter_500Medium" }]}>
                {item.category}
              </Text>
            </View>
            <Text style={[styles.stepCount, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
              {item.steps.length} steps
            </Text>
          </View>
        </View>
        <Feather name="chevron-right" size={18} color={colors.textSecondary} style={{ marginTop: 4 }} />
      </Pressable>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderGuide}
        contentContainerStyle={[
          styles.list,
          {
            paddingTop: topPadding + 16,
            paddingBottom: Platform.OS === "web" ? 100 : 100,
          },
        ]}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="automatic"
        scrollEnabled={!!filtered.length}
        ListHeaderComponent={
          <>
            <Text style={[styles.screenTitle, { color: colors.text, fontFamily: "Inter_700Bold" }]}>
              Step Guides
            </Text>
            <Text style={[styles.screenSub, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
              Detailed walkthroughs for every process
            </Text>
            <FlatList
              data={CATEGORIES}
              keyExtractor={(item) => item}
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.filterList}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => setSelectedCategory(item)}
                  style={[
                    styles.filterChip,
                    {
                      backgroundColor:
                        selectedCategory === item ? colors.tint : colors.backgroundTertiary,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      {
                        color: selectedCategory === item ? "#fff" : colors.textSecondary,
                        fontFamily:
                          selectedCategory === item ? "Inter_600SemiBold" : "Inter_400Regular",
                      },
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              )}
            />
          </>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Feather name="book-open" size={40} color={colors.textSecondary} />
            <Text style={[styles.emptyText, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
              No guides in this category
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { paddingHorizontal: 20 },
  screenTitle: { fontSize: 28, letterSpacing: -0.5, marginBottom: 4 },
  screenSub: { fontSize: 15, marginBottom: 16 },
  filterList: { marginBottom: 20, marginHorizontal: -4 },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 4,
  },
  filterText: { fontSize: 14 },
  card: {
    flexDirection: "row",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    alignItems: "flex-start",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
    marginTop: 2,
  },
  cardContent: { flex: 1 },
  cardTitle: { fontSize: 16, marginBottom: 4 },
  cardDesc: { fontSize: 14, lineHeight: 20, marginBottom: 10 },
  cardMeta: { flexDirection: "row", alignItems: "center", gap: 8 },
  badge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20 },
  badgeText: { fontSize: 12 },
  stepCount: { fontSize: 13 },
  empty: { alignItems: "center", justifyContent: "center", paddingTop: 60, gap: 12 },
  emptyText: { fontSize: 16 },
});
