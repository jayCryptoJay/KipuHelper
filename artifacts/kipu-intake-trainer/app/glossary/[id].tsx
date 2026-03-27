import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useNavigation } from "expo-router";
import React, { useEffect } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";

import Colors from "@/constants/colors";
import { GLOSSARY_TERMS } from "@/constants/kipuContent";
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

export default function GlossaryDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = isDark ? Colors.dark : Colors.light;
  const navigation = useNavigation();
  const { isBookmarked, toggleBookmark } = useAppContext();

  const term = GLOSSARY_TERMS.find((t) => t.id === id);
  const bookmarked = term ? isBookmarked(term.id) : false;

  useEffect(() => {
    if (term) {
      navigation.setOptions({
        headerTitle: term.term,
        headerRight: () => (
          <Pressable
            onPress={async () => {
              await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              toggleBookmark(term.id);
            }}
            style={{ marginRight: 4, padding: 8 }}
          >
            <Feather
              name="bookmark"
              size={20}
              color={bookmarked ? "#0A7EA4" : "#9BA3AC"}
            />
          </Pressable>
        ),
      });
    }
  }, [term, bookmarked]);

  if (!term) {
    return (
      <View style={[styles.empty, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.textSecondary }}>Term not found</Text>
      </View>
    );
  }

  const accent = CATEGORY_COLORS[term.category] || colors.tint;

  const relatedTerms = GLOSSARY_TERMS.filter(
    (t) => t.id !== term.id && t.category === term.category
  ).slice(0, 4);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Term header */}
      <View style={[styles.termHeader, { backgroundColor: accent + "15", borderColor: accent + "40" }]}>
        <View style={[styles.catBadge, { backgroundColor: accent }]}>
          <Text style={[styles.catText, { fontFamily: "Inter_600SemiBold" }]}>
            {term.category}
          </Text>
        </View>
        <Text style={[styles.termWord, { color: colors.text, fontFamily: "Inter_700Bold" }]}>
          {term.term}
        </Text>
      </View>

      {/* Definition */}
      <View style={[styles.defCard, { backgroundColor: colors.card }]}>
        <Text style={[styles.defLabel, { color: colors.textSecondary, fontFamily: "Inter_600SemiBold" }]}>
          DEFINITION
        </Text>
        <Text style={[styles.defText, { color: colors.text, fontFamily: "Inter_400Regular" }]}>
          {term.definition}
        </Text>
      </View>

      {/* Bookmark */}
      <Pressable
        style={({ pressed }) => [
          styles.bookmarkBtn,
          {
            backgroundColor: bookmarked ? colors.tintLight : colors.backgroundTertiary,
            opacity: pressed ? 0.75 : 1,
          },
        ]}
        onPress={async () => {
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          toggleBookmark(term.id);
        }}
      >
        <Feather
          name="bookmark"
          size={18}
          color={bookmarked ? colors.tint : colors.textSecondary}
        />
        <Text
          style={[
            styles.bookmarkText,
            {
              color: bookmarked ? colors.tint : colors.textSecondary,
              fontFamily: "Inter_500Medium",
            },
          ]}
        >
          {bookmarked ? "Bookmarked" : "Bookmark this term"}
        </Text>
      </Pressable>

      {/* Related Terms */}
      {relatedTerms.length > 0 && (
        <>
          <Text style={[styles.relatedTitle, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
            Related Terms
          </Text>
          {relatedTerms.map((rt) => (
            <View key={rt.id} style={[styles.relatedCard, { backgroundColor: colors.card }]}>
              <View style={[styles.relatedDot, { backgroundColor: accent }]} />
              <View style={styles.relatedContent}>
                <Text style={[styles.relatedTerm, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
                  {rt.term}
                </Text>
                <Text
                  numberOfLines={2}
                  style={[styles.relatedDef, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}
                >
                  {rt.definition}
                </Text>
              </View>
            </View>
          ))}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingBottom: 60 },
  empty: { flex: 1, justifyContent: "center", alignItems: "center" },
  termHeader: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    gap: 10,
  },
  catBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  catText: { fontSize: 12, color: "#fff", letterSpacing: 0.3 },
  termWord: { fontSize: 28, letterSpacing: -0.5 },
  defCard: {
    borderRadius: 14,
    padding: 18,
    marginBottom: 14,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  defLabel: { fontSize: 11, letterSpacing: 0.8, marginBottom: 10 },
  defText: { fontSize: 16, lineHeight: 26 },
  bookmarkBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  bookmarkText: { fontSize: 15 },
  relatedTitle: { fontSize: 17, marginBottom: 12 },
  relatedCard: {
    flexDirection: "row",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    alignItems: "flex-start",
    gap: 12,
  },
  relatedDot: { width: 8, height: 8, borderRadius: 4, marginTop: 7 },
  relatedContent: { flex: 1 },
  relatedTerm: { fontSize: 15, marginBottom: 4 },
  relatedDef: { fontSize: 13, lineHeight: 19 },
});
