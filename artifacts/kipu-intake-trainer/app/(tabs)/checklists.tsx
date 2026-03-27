import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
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
import { CHECKLISTS, Checklist } from "@/constants/kipuContent";
import { useAppContext } from "@/context/AppContext";

const ACCENT_COLORS = ["#0A7EA4", "#3B82F6", "#10B981"];

export default function ChecklistsScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = isDark ? Colors.dark : Colors.light;
  const insets = useSafeAreaInsets();
  const { getChecklistCompletion } = useAppContext();

  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const renderChecklist = ({ item, index }: { item: Checklist; index: number }) => {
    const pct = getChecklistCompletion(item.id, item.items.length);
    const completed = Math.round((pct / 100) * item.items.length);
    const accent = ACCENT_COLORS[index % ACCENT_COLORS.length];
    const requiredCount = item.items.filter((i) => i.required).length;

    return (
      <Pressable
        style={({ pressed }) => [
          styles.card,
          { backgroundColor: colors.card, opacity: pressed ? 0.75 : 1 },
        ]}
        onPress={() => router.push(`/checklist/${item.id}`)}
      >
        <View style={styles.cardTop}>
          <View style={[styles.iconBox, { backgroundColor: accent + "22" }]}>
            <Feather name={item.icon as any} size={22} color={accent} />
          </View>
          <View style={styles.progressContainer}>
            <View style={[styles.progressBg, { backgroundColor: colors.backgroundTertiary }]}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${pct}%` as any, backgroundColor: pct === 100 ? colors.success : accent },
                ]}
              />
            </View>
            <Text
              style={[
                styles.progressText,
                { color: pct === 100 ? colors.success : colors.textSecondary, fontFamily: "Inter_500Medium" },
              ]}
            >
              {completed}/{item.items.length}
            </Text>
          </View>
        </View>
        <Text style={[styles.cardTitle, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
          {item.title}
        </Text>
        <Text
          numberOfLines={2}
          style={[styles.cardDesc, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}
        >
          {item.description}
        </Text>
        <View style={styles.cardFooter}>
          <View style={styles.metaItem}>
            <Feather name="list" size={13} color={colors.textSecondary} />
            <Text style={[styles.metaText, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
              {item.items.length} items
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Feather name="star" size={13} color={accent} />
            <Text style={[styles.metaText, { color: accent, fontFamily: "Inter_400Regular" }]}>
              {requiredCount} required
            </Text>
          </View>
          {pct === 100 && (
            <View style={[styles.completedBadge, { backgroundColor: colors.successLight }]}>
              <Feather name="check-circle" size={12} color={colors.success} />
              <Text style={[styles.completedText, { color: colors.success, fontFamily: "Inter_600SemiBold" }]}>
                Complete
              </Text>
            </View>
          )}
        </View>
      </Pressable>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={CHECKLISTS}
        keyExtractor={(item) => item.id}
        renderItem={renderChecklist}
        contentContainerStyle={[
          styles.list,
          {
            paddingTop: topPadding + 16,
            paddingBottom: Platform.OS === "web" ? 100 : 100,
          },
        ]}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="automatic"
        scrollEnabled={!!CHECKLISTS.length}
        ListHeaderComponent={
          <>
            <Text style={[styles.screenTitle, { color: colors.text, fontFamily: "Inter_700Bold" }]}>
              Checklists
            </Text>
            <Text style={[styles.screenSub, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
              Track your documentation tasks
            </Text>
          </>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { paddingHorizontal: 20 },
  screenTitle: { fontSize: 28, letterSpacing: -0.5, marginBottom: 4 },
  screenSub: { fontSize: 15, marginBottom: 20 },
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
  },
  progressContainer: {
    flex: 1,
    gap: 4,
  },
  progressBg: {
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 3,
  },
  progressText: { fontSize: 12 },
  cardTitle: { fontSize: 17, marginBottom: 4 },
  cardDesc: { fontSize: 14, lineHeight: 20, marginBottom: 12 },
  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: { fontSize: 13 },
  completedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    marginLeft: "auto",
  },
  completedText: { fontSize: 12 },
});
