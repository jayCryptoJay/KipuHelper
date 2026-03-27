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
import { QUIZ_QUESTIONS } from "@/constants/kipuContent";
import { useAppContext } from "@/context/AppContext";

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function QuizLobbyScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = isDark ? Colors.dark : Colors.light;
  const insets = useSafeAreaInsets();
  const { quizHistory, getBestScore } = useAppContext();

  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const best = getBestScore();
  const recentHistory = quizHistory.slice(0, 5);

  function getScoreColor(pct: number) {
    if (pct >= 80) return colors.success;
    if (pct >= 60) return colors.warning;
    return colors.danger;
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: topPadding + 16,
          paddingBottom: Platform.OS === "web" ? 100 : 100,
        },
      ]}
      showsVerticalScrollIndicator={false}
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text style={[styles.screenTitle, { color: colors.text, fontFamily: "Inter_700Bold" }]}>
        Knowledge Quiz
      </Text>
      <Text style={[styles.screenSub, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
        Test your Kipu & intake knowledge
      </Text>

      {/* Quiz Card */}
      <View style={[styles.quizCard, { backgroundColor: colors.tint }]}>
        <Feather name="help-circle" size={36} color="rgba(255,255,255,0.9)" />
        <Text style={[styles.quizCardTitle, { fontFamily: "Inter_700Bold" }]}>
          {QUIZ_QUESTIONS.length} Questions
        </Text>
        <Text style={[styles.quizCardDesc, { fontFamily: "Inter_400Regular" }]}>
          Covers admissions, insurance, Kipu navigation, clinical terminology, and compliance
        </Text>
        <Pressable
          style={({ pressed }) => [
            styles.startBtn,
            { opacity: pressed ? 0.85 : 1 },
          ]}
          onPress={() => router.push("/quiz")}
        >
          <Text style={[styles.startBtnText, { fontFamily: "Inter_700Bold" }]}>Start Quiz</Text>
          <Feather name="arrow-right" size={18} color={colors.tint} />
        </Pressable>
      </View>

      {/* Best Score */}
      {best && (
        <View style={[styles.bestRow, { backgroundColor: colors.successLight }]}>
          <Feather name="award" size={20} color={colors.success} />
          <View style={styles.bestInfo}>
            <Text style={[styles.bestLabel, { color: colors.success, fontFamily: "Inter_600SemiBold" }]}>
              Personal Best
            </Text>
            <Text style={[styles.bestSub, { color: colors.success + "BB", fontFamily: "Inter_400Regular" }]}>
              {best.score}/{best.total} correct · {formatDate(best.date)}
            </Text>
          </View>
          <Text style={[styles.bestScore, { color: colors.success, fontFamily: "Inter_700Bold" }]}>
            {best.percentage}%
          </Text>
        </View>
      )}

      {/* Tips for Quiz */}
      <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
        What's Covered
      </Text>
      {[
        { label: "Admissions Process", icon: "user-plus", color: colors.tint },
        { label: "Insurance & Authorization", icon: "shield", color: colors.info },
        { label: "Levels of Care (LOC)", icon: "layers", color: colors.purple },
        { label: "Clinical Terminology", icon: "activity", color: colors.success },
        { label: "HIPAA & 42 CFR Part 2", icon: "lock", color: colors.warning },
        { label: "Kipu Navigation", icon: "grid", color: colors.danger },
      ].map((topic) => (
        <View
          key={topic.label}
          style={[styles.topicRow, { backgroundColor: colors.card }]}
        >
          <View style={[styles.topicIcon, { backgroundColor: topic.color + "20" }]}>
            <Feather name={topic.icon as any} size={16} color={topic.color} />
          </View>
          <Text style={[styles.topicLabel, { color: colors.text, fontFamily: "Inter_500Medium" }]}>
            {topic.label}
          </Text>
        </View>
      ))}

      {/* History */}
      {recentHistory.length > 0 && (
        <>
          <Text
            style={[styles.sectionTitle, { color: colors.text, fontFamily: "Inter_600SemiBold", marginTop: 8 }]}
          >
            Recent Attempts
          </Text>
          {recentHistory.map((h, i) => {
            const scoreColor = getScoreColor(h.percentage);
            return (
              <View key={i} style={[styles.historyRow, { backgroundColor: colors.card }]}>
                <View>
                  <Text style={[styles.historyDate, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
                    {formatDate(h.date)}
                  </Text>
                  <Text style={[styles.historyDetail, { color: colors.text, fontFamily: "Inter_500Medium" }]}>
                    {h.score} / {h.total} correct
                  </Text>
                </View>
                <View style={[styles.scorePill, { backgroundColor: scoreColor + "22" }]}>
                  <Text style={[styles.scorePillText, { color: scoreColor, fontFamily: "Inter_700Bold" }]}>
                    {h.percentage}%
                  </Text>
                </View>
              </View>
            );
          })}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 20 },
  screenTitle: { fontSize: 28, letterSpacing: -0.5, marginBottom: 4 },
  screenSub: { fontSize: 15, marginBottom: 20 },
  quizCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    alignItems: "center",
    gap: 12,
  },
  quizCardTitle: {
    fontSize: 28,
    color: "#fff",
    letterSpacing: -0.5,
  },
  quizCardDesc: {
    fontSize: 15,
    color: "rgba(255,255,255,0.85)",
    textAlign: "center",
    lineHeight: 22,
  },
  startBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 50,
    paddingVertical: 14,
    paddingHorizontal: 28,
    gap: 8,
    marginTop: 4,
  },
  startBtnText: { fontSize: 17, color: "#0A7EA4" },
  bestRow: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    padding: 14,
    marginBottom: 24,
    gap: 12,
  },
  bestInfo: { flex: 1 },
  bestLabel: { fontSize: 15 },
  bestSub: { fontSize: 13, marginTop: 1 },
  bestScore: { fontSize: 24 },
  sectionTitle: { fontSize: 17, marginBottom: 12 },
  topicRow: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    gap: 12,
  },
  topicIcon: {
    width: 34,
    height: 34,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
  },
  topicLabel: { fontSize: 15 },
  historyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
  },
  historyDate: { fontSize: 13, marginBottom: 2 },
  historyDetail: { fontSize: 15 },
  scorePill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  scorePillText: { fontSize: 16 },
});
