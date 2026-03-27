import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";
import { GLOSSARY_TERMS, GlossaryTerm } from "@/constants/kipuContent";
import { useAppContext } from "@/context/AppContext";

const CATEGORY_COLORS: Record<string, string> = {
  "System": "#0A7EA4",
  "Core Concept": "#8B5CF6",
  "Intake": "#3B82F6",
  "Clinical": "#10B981",
  "Insurance": "#F59E0B",
  "Level of Care": "#EF4444",
  "Legal/Compliance": "#6B7280",
  "Documentation": "#EC4899",
  "Discharge": "#14B8A6",
};

const ALL_CATEGORIES = ["All", "Bookmarked", ...Array.from(new Set(GLOSSARY_TERMS.map((t) => t.category)))];

export default function GlossaryScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = isDark ? Colors.dark : Colors.light;
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { isBookmarked, toggleBookmark, bookmarkedTerms } = useAppContext();

  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const filtered = useMemo(() => {
    let terms = GLOSSARY_TERMS;
    if (selectedCategory === "Bookmarked") {
      terms = terms.filter((t) => isBookmarked(t.id));
    } else if (selectedCategory !== "All") {
      terms = terms.filter((t) => t.category === selectedCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      terms = terms.filter(
        (t) =>
          t.term.toLowerCase().includes(q) ||
          t.definition.toLowerCase().includes(q)
      );
    }
    return terms.sort((a, b) => a.term.localeCompare(b.term));
  }, [search, selectedCategory, bookmarkedTerms]);

  const renderTerm = ({ item }: { item: GlossaryTerm }) => {
    const accent = CATEGORY_COLORS[item.category] || colors.tint;
    const bookmarked = isBookmarked(item.id);

    return (
      <Pressable
        style={({ pressed }) => [
          styles.termCard,
          { backgroundColor: colors.card, opacity: pressed ? 0.75 : 1 },
        ]}
        onPress={() => router.push(`/glossary/${item.id}`)}
      >
        <View style={styles.termTop}>
          <View style={styles.termHeaderLeft}>
            <View style={[styles.categoryDot, { backgroundColor: accent }]} />
            <Text style={[styles.termWord, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
              {item.term}
            </Text>
          </View>
          <Pressable
            onPress={async (e) => {
              e.stopPropagation();
              await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              toggleBookmark(item.id);
            }}
            style={styles.bookmarkBtn}
          >
            <Feather
              name={bookmarked ? "bookmark" : "bookmark"}
              size={18}
              color={bookmarked ? colors.tint : colors.textSecondary}
            />
          </Pressable>
        </View>
        <Text
          numberOfLines={2}
          style={[styles.termDef, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}
        >
          {item.definition}
        </Text>
        <View style={[styles.catBadge, { backgroundColor: accent + "18" }]}>
          <Text style={[styles.catBadgeText, { color: accent, fontFamily: "Inter_500Medium" }]}>
            {item.category}
          </Text>
        </View>
      </Pressable>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderTerm}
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
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <>
            <Text style={[styles.screenTitle, { color: colors.text, fontFamily: "Inter_700Bold" }]}>
              Glossary
            </Text>
            <Text style={[styles.screenSub, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
              {GLOSSARY_TERMS.length} Kipu & intake terms
            </Text>
            {/* Search */}
            <View style={[styles.searchBox, { backgroundColor: colors.backgroundTertiary }]}>
              <Feather name="search" size={16} color={colors.textSecondary} />
              <TextInput
                placeholder="Search terms..."
                placeholderTextColor={colors.textSecondary}
                value={search}
                onChangeText={setSearch}
                style={[styles.searchInput, { color: colors.text, fontFamily: "Inter_400Regular" }]}
                returnKeyType="search"
              />
              {search.length > 0 && (
                <Pressable onPress={() => setSearch("")}>
                  <Feather name="x-circle" size={16} color={colors.textSecondary} />
                </Pressable>
              )}
            </View>
            {/* Category filter */}
            <FlatList
              data={ALL_CATEGORIES}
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
                  {item === "Bookmarked" && (
                    <Feather
                      name="bookmark"
                      size={12}
                      color={selectedCategory === item ? "#fff" : colors.textSecondary}
                      style={{ marginRight: 4 }}
                    />
                  )}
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
            <Feather name="book" size={40} color={colors.textSecondary} />
            <Text style={[styles.emptyText, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
              {selectedCategory === "Bookmarked"
                ? "No bookmarked terms yet"
                : "No terms found"}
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
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 10,
    marginBottom: 14,
  },
  searchInput: { flex: 1, fontSize: 15 },
  filterList: { marginBottom: 20, marginHorizontal: -4 },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    marginHorizontal: 4,
  },
  filterText: { fontSize: 13 },
  termCard: {
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  termTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  termHeaderLeft: { flexDirection: "row", alignItems: "center", gap: 8, flex: 1 },
  categoryDot: { width: 8, height: 8, borderRadius: 4 },
  termWord: { fontSize: 16, flex: 1 },
  bookmarkBtn: { padding: 4 },
  termDef: { fontSize: 14, lineHeight: 20, marginBottom: 10 },
  catBadge: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20 },
  catBadgeText: { fontSize: 12 },
  empty: { alignItems: "center", justifyContent: "center", paddingTop: 60, gap: 12 },
  emptyText: { fontSize: 16 },
});
