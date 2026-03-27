import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";
import { CHECKLISTS, QUIZ_QUESTIONS, STEP_GUIDES } from "@/constants/kipuContent";
import { useAppContext } from "@/context/AppContext";

const QUICK_TIPS = [
  "Always confirm bed availability in the Census before committing to an admission time.",
  "Document the VOB rep's name and reference number — you may need it for disputes.",
  "Submit NOA to insurance within 24-48 hours of admission to avoid claim denials.",
  "CIWA is for alcohol withdrawal; COWS is for opioid withdrawal — know the difference.",
  "42 CFR Part 2 provides stricter protections for SUD records than standard HIPAA.",
  "An episode in Kipu is the 'container' for all documentation during a patient's stay.",
];

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = isDark ? Colors.dark : Colors.light;
  const insets = useSafeAreaInsets();
  const { quizHistory, getChecklistCompletion } = useAppContext();

  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const bottomPadding = Platform.OS === "web" ? 34 : 0;

  const tipIndex = new Date().getDate() % QUICK_TIPS.length;
  const todayTip = QUICK_TIPS[tipIndex];

  const bestScore =
    quizHistory.length > 0
      ? Math.max(...quizHistory.map((h) => h.percentage))
      : null;

  const totalChecklistsStarted = CHECKLISTS.filter((c) => {
    const pct = getChecklistCompletion(c.id, c.items.length);
    return pct > 0;
  }).length;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: topPadding + 16,
          paddingBottom: bottomPadding + 100,
        },
      ]}
      showsVerticalScrollIndicator={false}
      contentInsetAdjustmentBehavior="automatic"
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
            Mountain Vista Farms
          </Text>
          <Text style={[styles.title, { color: colors.text, fontFamily: "Inter_700Bold" }]}>
            Kipu Training
          </Text>
        </View>
        <View style={[styles.logoContainer, { backgroundColor: colors.tint }]}>
          <Feather name="activity" size={22} color="#fff" />
        </View>
      </View>

      {/* Daily Tip */}
      <View style={[styles.tipCard, { backgroundColor: colors.tintLight, borderColor: colors.tint }]}>
        <View style={styles.tipHeader}>
          <Feather name="zap" size={14} color={colors.tint} />
          <Text style={[styles.tipLabel, { color: colors.tint, fontFamily: "Inter_600SemiBold" }]}>
            TIP OF THE DAY
          </Text>
        </View>
        <Text style={[styles.tipText, { color: colors.text, fontFamily: "Inter_400Regular" }]}>
          {todayTip}
        </Text>
      </View>

      {/* Progress Stats */}
      <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
        Your Progress
      </Text>
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: colors.card }]}>
          <Text style={[styles.statNumber, { color: colors.tint, fontFamily: "Inter_700Bold" }]}>
            {quizHistory.length}
          </Text>
          <Text style={[styles.statLabel, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
            Quizzes Taken
          </Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: colors.card }]}>
          <Text style={[styles.statNumber, { color: colors.success, fontFamily: "Inter_700Bold" }]}>
            {bestScore !== null ? `${bestScore}%` : "--"}
          </Text>
          <Text style={[styles.statLabel, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
            Best Score
          </Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: colors.card }]}>
          <Text style={[styles.statNumber, { color: colors.purple, fontFamily: "Inter_700Bold" }]}>
            {totalChecklistsStarted}
          </Text>
          <Text style={[styles.statLabel, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
            Checklists Used
          </Text>
        </View>
      </View>

      {/* Quick Access */}
      <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
        Quick Access
      </Text>
      <View style={styles.quickGrid}>
        <Pressable
          style={({ pressed }) => [
            styles.quickCard,
            { backgroundColor: colors.tintLight, opacity: pressed ? 0.7 : 1 },
          ]}
          onPress={() => router.push("/guide/s1")}
        >
          <Feather name="user-plus" size={24} color={colors.tint} />
          <Text style={[styles.quickCardTitle, { color: colors.tint, fontFamily: "Inter_600SemiBold" }]}>
            New Admission
          </Text>
          <Text style={[styles.quickCardSub, { color: colors.tint + "99", fontFamily: "Inter_400Regular" }]}>
            10-step guide
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.quickCard,
            { backgroundColor: colors.infoLight, opacity: pressed ? 0.7 : 1 },
          ]}
          onPress={() => router.push("/guide/s2")}
        >
          <Feather name="shield" size={24} color={colors.info} />
          <Text style={[styles.quickCardTitle, { color: colors.info, fontFamily: "Inter_600SemiBold" }]}>
            Insurance VOB
          </Text>
          <Text style={[styles.quickCardSub, { color: colors.info + "99", fontFamily: "Inter_400Regular" }]}>
            5-step guide
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.quickCard,
            { backgroundColor: colors.successLight, opacity: pressed ? 0.7 : 1 },
          ]}
          onPress={() => router.push("/checklist/c1")}
        >
          <Feather name="clipboard" size={24} color={colors.success} />
          <Text style={[styles.quickCardTitle, { color: colors.success, fontFamily: "Inter_600SemiBold" }]}>
            Admission
          </Text>
          <Text style={[styles.quickCardSub, { color: colors.success + "99", fontFamily: "Inter_400Regular" }]}>
            Checklist
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.quickCard,
            { backgroundColor: colors.purpleLight, opacity: pressed ? 0.7 : 1 },
          ]}
          onPress={() => router.push("/(tabs)/quiz")}
        >
          <Feather name="help-circle" size={24} color={colors.purple} />
          <Text style={[styles.quickCardTitle, { color: colors.purple, fontFamily: "Inter_600SemiBold" }]}>
            Test Yourself
          </Text>
          <Text style={[styles.quickCardSub, { color: colors.purple + "99", fontFamily: "Inter_400Regular" }]}>
            {QUIZ_QUESTIONS.length} questions
          </Text>
        </Pressable>
      </View>

      {/* Step Guides Preview */}
      <View style={styles.sectionRow}>
        <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
          Step Guides
        </Text>
        <Pressable onPress={() => router.push("/(tabs)/guides")}>
          <Text style={[styles.seeAll, { color: colors.tint, fontFamily: "Inter_500Medium" }]}>See all</Text>
        </Pressable>
      </View>
      {STEP_GUIDES.slice(0, 3).map((guide) => (
        <Pressable
          key={guide.id}
          style={({ pressed }) => [
            styles.guideRow,
            { backgroundColor: colors.card, opacity: pressed ? 0.7 : 1 },
          ]}
          onPress={() => router.push(`/guide/${guide.id}`)}
        >
          <View style={[styles.guideIcon, { backgroundColor: colors.tintLight }]}>
            <Feather name={guide.icon as any} size={18} color={colors.tint} />
          </View>
          <View style={styles.guideInfo}>
            <Text style={[styles.guideName, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
              {guide.title}
            </Text>
            <Text style={[styles.guideDesc, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
              {guide.steps.length} steps • {guide.category}
            </Text>
          </View>
          <Feather name="chevron-right" size={18} color={colors.textSecondary} />
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 20 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  greeting: { fontSize: 13, marginBottom: 2 },
  title: { fontSize: 28, letterSpacing: -0.5 },
  logoContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  tipCard: {
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
  },
  tipHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },
  tipLabel: { fontSize: 11, letterSpacing: 0.8 },
  tipText: { fontSize: 14, lineHeight: 22 },
  sectionTitle: { fontSize: 17, marginBottom: 12, marginTop: 4 },
  sectionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    marginTop: 4,
  },
  seeAll: { fontSize: 14 },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: { fontSize: 24, marginBottom: 2 },
  statLabel: { fontSize: 11, textAlign: "center" },
  quickGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 24,
  },
  quickCard: {
    width: "47.5%",
    borderRadius: 14,
    padding: 16,
    gap: 8,
  },
  quickCardTitle: { fontSize: 15 },
  quickCardSub: { fontSize: 12 },
  guideRow: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  guideIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  guideInfo: { flex: 1 },
  guideName: { fontSize: 15, marginBottom: 2 },
  guideDesc: { fontSize: 13 },
});
