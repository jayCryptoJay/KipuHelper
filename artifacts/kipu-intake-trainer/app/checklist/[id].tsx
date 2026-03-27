import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useNavigation } from "expo-router";
import React, { useEffect } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";

import Colors from "@/constants/colors";
import { CHECKLISTS, ChecklistItem } from "@/constants/kipuContent";
import { useAppContext } from "@/context/AppContext";

const ACCENT_COLORS: Record<string, string> = {
  c1: "#0A7EA4",
  c2: "#3B82F6",
  c3: "#10B981",
};

export default function ChecklistDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = isDark ? Colors.dark : Colors.light;
  const navigation = useNavigation();
  const { checklistProgress, toggleChecklistItem, resetChecklist, getChecklistCompletion } =
    useAppContext();

  const checklist = CHECKLISTS.find((c) => c.id === id);
  const accent = id ? ACCENT_COLORS[id] || colors.tint : colors.tint;

  const pct = checklist ? getChecklistCompletion(id!, checklist.items.length) : 0;
  const completedCount = checklist
    ? Math.round((pct / 100) * checklist.items.length)
    : 0;

  useEffect(() => {
    if (checklist) {
      navigation.setOptions({
        headerTitle: checklist.title,
        headerRight: () => (
          <Pressable
            onPress={() => {
              Alert.alert(
                "Reset Checklist",
                "Are you sure you want to clear all checked items?",
                [
                  { text: "Cancel", style: "cancel" },
                  {
                    text: "Reset",
                    style: "destructive",
                    onPress: () => resetChecklist(id!),
                  },
                ]
              );
            }}
            style={{ marginRight: 4, padding: 8 }}
          >
            <Feather name="refresh-ccw" size={18} color={accent} />
          </Pressable>
        ),
      });
    }
  }, [checklist]);

  if (!checklist) {
    return (
      <View style={[styles.empty, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.textSecondary }}>Checklist not found</Text>
      </View>
    );
  }

  const requiredItems = checklist.items.filter((i) => i.required);
  const optionalItems = checklist.items.filter((i) => !i.required);
  const progress = checklistProgress[id!] || {};

  const renderItem = (item: ChecklistItem) => {
    const checked = !!progress[item.id];
    return (
      <Pressable
        key={item.id}
        style={({ pressed }) => [
          styles.itemRow,
          {
            backgroundColor: checked ? accent + "0D" : colors.card,
            opacity: pressed ? 0.75 : 1,
            borderColor: checked ? accent + "40" : colors.border,
          },
        ]}
        onPress={async () => {
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          toggleChecklistItem(id!, item.id);
        }}
      >
        <View
          style={[
            styles.checkbox,
            {
              backgroundColor: checked ? accent : "transparent",
              borderColor: checked ? accent : colors.border,
            },
          ]}
        >
          {checked && <Feather name="check" size={13} color="#fff" />}
        </View>
        <View style={styles.itemContent}>
          <Text
            style={[
              styles.itemLabel,
              {
                color: checked ? colors.textSecondary : colors.text,
                fontFamily: "Inter_500Medium",
                textDecorationLine: checked ? "line-through" : "none",
              },
            ]}
          >
            {item.label}
          </Text>
          {item.description && (
            <Text style={[styles.itemDesc, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
              {item.description}
            </Text>
          )}
        </View>
        {!item.required && (
          <Text style={[styles.optionalTag, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
            opt
          </Text>
        )}
      </Pressable>
    );
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Progress Card */}
      <View style={[styles.progressCard, { backgroundColor: accent + "15", borderColor: accent + "40" }]}>
        <View style={styles.progressTop}>
          <View>
            <Text style={[styles.progressLabel, { color: accent, fontFamily: "Inter_600SemiBold" }]}>
              {pct === 100 ? "Complete!" : "Progress"}
            </Text>
            <Text style={[styles.progressCount, { color: colors.text, fontFamily: "Inter_700Bold" }]}>
              {completedCount}/{checklist.items.length} items
            </Text>
          </View>
          <View style={[styles.pctCircle, { borderColor: accent }]}>
            <Text style={[styles.pctText, { color: accent, fontFamily: "Inter_700Bold" }]}>
              {Math.round(pct)}%
            </Text>
          </View>
        </View>
        <View style={[styles.progressBg, { backgroundColor: accent + "30" }]}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${pct}%` as any,
                backgroundColor: pct === 100 ? colors.success : accent,
              },
            ]}
          />
        </View>
        {pct === 100 && (
          <View style={styles.completeRow}>
            <Feather name="check-circle" size={16} color={colors.success} />
            <Text style={[styles.completeText, { color: colors.success, fontFamily: "Inter_600SemiBold" }]}>
              All items completed
            </Text>
          </View>
        )}
      </View>

      {/* Required Items */}
      <Text style={[styles.sectionLabel, { color: colors.textSecondary, fontFamily: "Inter_600SemiBold" }]}>
        REQUIRED ({requiredItems.length})
      </Text>
      {requiredItems.map(renderItem)}

      {/* Optional Items */}
      {optionalItems.length > 0 && (
        <>
          <Text
            style={[
              styles.sectionLabel,
              { color: colors.textSecondary, fontFamily: "Inter_600SemiBold", marginTop: 8 },
            ]}
          >
            OPTIONAL ({optionalItems.length})
          </Text>
          {optionalItems.map(renderItem)}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingBottom: 60 },
  empty: { flex: 1, justifyContent: "center", alignItems: "center" },
  progressCard: {
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    gap: 12,
  },
  progressTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  progressLabel: { fontSize: 12, letterSpacing: 0.5, marginBottom: 4 },
  progressCount: { fontSize: 22 },
  pctCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 3,
    justifyContent: "center",
    alignItems: "center",
  },
  pctText: { fontSize: 16 },
  progressBg: { height: 8, borderRadius: 4, overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: 4 },
  completeRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 4 },
  completeText: { fontSize: 14 },
  sectionLabel: { fontSize: 12, letterSpacing: 0.8, marginBottom: 10 },
  itemRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    gap: 12,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 1,
    flexShrink: 0,
  },
  itemContent: { flex: 1 },
  itemLabel: { fontSize: 15, lineHeight: 22 },
  itemDesc: { fontSize: 13, lineHeight: 18, marginTop: 4 },
  optionalTag: { fontSize: 11, marginTop: 4 },
});
