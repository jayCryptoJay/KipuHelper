import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useCallback, useRef, useState } from "react";
import {
  Animated,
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

type QuizState = "active" | "answered" | "finished";

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuizScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = isDark ? Colors.dark : Colors.light;
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const bottomPadding = Platform.OS === "web" ? 34 : insets.bottom;
  const { addQuizScore } = useAppContext();

  const [questions] = useState(() => shuffleArray(QUIZ_QUESTIONS));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizState, setQuizState] = useState<QuizState>("active");
  const [score, setScore] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState<typeof QUIZ_QUESTIONS>([]);

  const shakeAnim = useRef(new Animated.Value(0)).current;

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;
  const progress = (currentIndex + (quizState === "answered" ? 1 : 0)) / questions.length;

  const handleSelect = useCallback(
    async (optionIndex: number) => {
      if (quizState !== "active") return;
      setSelectedOption(optionIndex);
      setQuizState("answered");

      if (optionIndex === currentQuestion.correctIndex) {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setScore((s) => s + 1);
      } else {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        setWrongAnswers((prev) => [...prev, currentQuestion]);
        Animated.sequence([
          Animated.timing(shakeAnim, { toValue: 10, duration: 60, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: -10, duration: 60, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: 8, duration: 60, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: -8, duration: 60, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
        ]).start();
      }
    },
    [quizState, currentQuestion]
  );

  const handleNext = useCallback(async () => {
    if (isLastQuestion) {
      const finalScore = selectedOption === currentQuestion.correctIndex ? score + 1 : score;
      const actualScore = quizState === "answered" && selectedOption === currentQuestion.correctIndex
        ? score
        : score;
      await addQuizScore(score, questions.length);
      setQuizState("finished");
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setQuizState("active");
    }
  }, [isLastQuestion, score, questions.length, selectedOption, currentQuestion]);

  const getOptionStyle = (index: number) => {
    if (quizState === "active") {
      return {
        backgroundColor: colors.card,
        borderColor: colors.border,
      };
    }
    if (index === currentQuestion.correctIndex) {
      return {
        backgroundColor: colors.successLight,
        borderColor: colors.success,
      };
    }
    if (index === selectedOption && selectedOption !== currentQuestion.correctIndex) {
      return {
        backgroundColor: colors.dangerLight,
        borderColor: colors.danger,
      };
    }
    return {
      backgroundColor: colors.card,
      borderColor: colors.border,
    };
  };

  const getOptionTextColor = (index: number) => {
    if (quizState === "active") return colors.text;
    if (index === currentQuestion.correctIndex) return colors.success;
    if (index === selectedOption && selectedOption !== currentQuestion.correctIndex) return colors.danger;
    return colors.textSecondary;
  };

  const percentage = Math.round((score / questions.length) * 100);

  if (quizState === "finished") {
    const grade = percentage >= 90 ? "A" : percentage >= 80 ? "B" : percentage >= 70 ? "C" : percentage >= 60 ? "D" : "F";
    const gradeColor =
      percentage >= 80 ? colors.success : percentage >= 60 ? colors.warning : colors.danger;

    return (
      <ScrollView
        style={[styles.finishContainer, { backgroundColor: colors.background }]}
        contentContainerStyle={[
          styles.finishContent,
          { paddingTop: topPadding + 20, paddingBottom: bottomPadding + 40 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Score circle */}
        <View style={[styles.scoreCircle, { borderColor: gradeColor }]}>
          <Text style={[styles.scoreGrade, { color: gradeColor, fontFamily: "Inter_700Bold" }]}>
            {grade}
          </Text>
          <Text style={[styles.scorePct, { color: gradeColor, fontFamily: "Inter_600SemiBold" }]}>
            {percentage}%
          </Text>
        </View>

        <Text style={[styles.finishTitle, { color: colors.text, fontFamily: "Inter_700Bold" }]}>
          {percentage >= 80 ? "Great work!" : percentage >= 60 ? "Keep studying!" : "More practice needed"}
        </Text>

        <Text style={[styles.finishSub, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
          {score} out of {questions.length} correct
        </Text>

        {/* Wrong answers review */}
        {wrongAnswers.length > 0 && (
          <>
            <Text style={[styles.reviewTitle, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
              Review Missed Questions
            </Text>
            {wrongAnswers.map((q) => (
              <View key={q.id} style={[styles.reviewCard, { backgroundColor: colors.card }]}>
                <View style={[styles.reviewBadge, { backgroundColor: colors.dangerLight }]}>
                  <Feather name="x" size={12} color={colors.danger} />
                  <Text style={[styles.reviewBadgeText, { color: colors.danger, fontFamily: "Inter_500Medium" }]}>
                    Missed
                  </Text>
                </View>
                <Text style={[styles.reviewQ, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
                  {q.question}
                </Text>
                <View style={[styles.reviewAnswer, { backgroundColor: colors.successLight }]}>
                  <Feather name="check" size={13} color={colors.success} />
                  <Text style={[styles.reviewAnswerText, { color: colors.success, fontFamily: "Inter_500Medium" }]}>
                    {q.options[q.correctIndex]}
                  </Text>
                </View>
                <Text style={[styles.reviewExp, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
                  {q.explanation}
                </Text>
              </View>
            ))}
          </>
        )}

        {/* Actions */}
        <View style={styles.finishActions}>
          <Pressable
            style={({ pressed }) => [
              styles.retakeBtn,
              { backgroundColor: colors.tint, opacity: pressed ? 0.85 : 1 },
            ]}
            onPress={() => router.replace("/quiz")}
          >
            <Feather name="refresh-cw" size={18} color="#fff" />
            <Text style={[styles.retakeBtnText, { fontFamily: "Inter_700Bold" }]}>Retake Quiz</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              styles.doneBtn,
              { backgroundColor: colors.backgroundTertiary, opacity: pressed ? 0.85 : 1 },
            ]}
            onPress={() => router.back()}
          >
            <Text style={[styles.doneBtnText, { color: colors.textSecondary, fontFamily: "Inter_500Medium" }]}>
              Done
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPadding + 12 }]}>
        <Pressable onPress={() => router.back()} style={styles.closeBtn}>
          <Feather name="x" size={22} color={colors.textSecondary} />
        </Pressable>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${progress * 100}%` as any, backgroundColor: colors.tint },
            ]}
          />
        </View>
        <Text style={[styles.questionCounter, { color: colors.textSecondary, fontFamily: "Inter_500Medium" }]}>
          {currentIndex + 1}/{questions.length}
        </Text>
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={[styles.bodyContent, { paddingBottom: bottomPadding + 40 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        scrollEnabled
      >
        {/* Question */}
        <Animated.View style={{ transform: [{ translateX: shakeAnim }] }}>
          <Text style={[styles.questionText, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
            {currentQuestion.question}
          </Text>
        </Animated.View>

        {/* Options */}
        <View style={styles.options}>
          {currentQuestion.options.map((option, index) => {
            const optStyle = getOptionStyle(index);
            const textColor = getOptionTextColor(index);
            const isCorrect = quizState === "answered" && index === currentQuestion.correctIndex;
            const isWrong =
              quizState === "answered" &&
              index === selectedOption &&
              selectedOption !== currentQuestion.correctIndex;

            return (
              <Pressable
                key={index}
                style={({ pressed }) => [
                  styles.option,
                  optStyle,
                  { opacity: quizState === "active" && pressed ? 0.75 : 1 },
                ]}
                onPress={() => handleSelect(index)}
                disabled={quizState !== "active"}
              >
                <View style={styles.optionLeft}>
                  <View
                    style={[
                      styles.optionBubble,
                      {
                        backgroundColor: isCorrect
                          ? colors.success
                          : isWrong
                          ? colors.danger
                          : colors.backgroundTertiary,
                        borderColor: isCorrect
                          ? colors.success
                          : isWrong
                          ? colors.danger
                          : colors.border,
                      },
                    ]}
                  >
                    {isCorrect ? (
                      <Feather name="check" size={14} color="#fff" />
                    ) : isWrong ? (
                      <Feather name="x" size={14} color="#fff" />
                    ) : (
                      <Text style={[styles.optionLetter, { color: colors.textSecondary, fontFamily: "Inter_600SemiBold" }]}>
                        {["A", "B", "C", "D"][index]}
                      </Text>
                    )}
                  </View>
                  <Text style={[styles.optionText, { color: textColor, fontFamily: "Inter_500Medium" }]}>
                    {option}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Explanation + Next */}
        {quizState === "answered" && (
          <View>
            <View
              style={[
                styles.explanationCard,
                {
                  backgroundColor:
                    selectedOption === currentQuestion.correctIndex
                      ? colors.successLight
                      : colors.warningLight,
                },
              ]}
            >
              <View style={styles.explanationHeader}>
                <Feather
                  name={selectedOption === currentQuestion.correctIndex ? "check-circle" : "info"}
                  size={16}
                  color={
                    selectedOption === currentQuestion.correctIndex
                      ? colors.success
                      : colors.warning
                  }
                />
                <Text
                  style={[
                    styles.explanationLabel,
                    {
                      color:
                        selectedOption === currentQuestion.correctIndex
                          ? colors.success
                          : colors.warning,
                      fontFamily: "Inter_600SemiBold",
                    },
                  ]}
                >
                  {selectedOption === currentQuestion.correctIndex ? "Correct!" : "Explanation"}
                </Text>
              </View>
              <Text
                style={[
                  styles.explanationText,
                  {
                    color: colors.text,
                    fontFamily: "Inter_400Regular",
                  },
                ]}
              >
                {currentQuestion.explanation}
              </Text>
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.nextBtn,
                { backgroundColor: colors.tint, opacity: pressed ? 0.85 : 1 },
              ]}
              onPress={handleNext}
            >
              <Text style={[styles.nextBtnText, { fontFamily: "Inter_700Bold" }]}>
                {isLastQuestion ? "See Results" : "Next Question"}
              </Text>
              <Feather name="arrow-right" size={18} color="#fff" />
            </Pressable>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 14,
  },
  closeBtn: { padding: 4 },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: "#E2E8F0",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: { height: "100%", borderRadius: 3 },
  questionCounter: { fontSize: 13, minWidth: 40, textAlign: "right" },
  body: { flex: 1 },
  bodyContent: { paddingHorizontal: 20 },
  questionText: {
    fontSize: 21,
    lineHeight: 30,
    marginBottom: 28,
    letterSpacing: -0.3,
  },
  options: { gap: 10, marginBottom: 20 },
  option: {
    borderRadius: 14,
    padding: 16,
    borderWidth: 1.5,
  },
  optionLeft: { flexDirection: "row", alignItems: "center", gap: 14 },
  optionBubble: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1.5,
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
  optionLetter: { fontSize: 14 },
  optionText: { flex: 1, fontSize: 15, lineHeight: 22 },
  explanationCard: {
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    gap: 8,
  },
  explanationHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
  explanationLabel: { fontSize: 14 },
  explanationText: { fontSize: 14, lineHeight: 22 },
  nextBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    borderRadius: 14,
    paddingVertical: 16,
    marginBottom: 16,
  },
  nextBtnText: { fontSize: 17, color: "#fff" },
  // Finished state
  finishContainer: { flex: 1 },
  finishContent: { paddingHorizontal: 20, alignItems: "center" },
  scoreCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 6,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  scoreGrade: { fontSize: 52, lineHeight: 60 },
  scorePct: { fontSize: 18 },
  finishTitle: { fontSize: 26, marginBottom: 8, letterSpacing: -0.5, textAlign: "center" },
  finishSub: { fontSize: 16, marginBottom: 28, textAlign: "center" },
  reviewTitle: { fontSize: 18, alignSelf: "flex-start", marginBottom: 14 },
  reviewCard: {
    width: "100%",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    gap: 10,
  },
  reviewBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  reviewBadgeText: { fontSize: 12 },
  reviewQ: { fontSize: 15, lineHeight: 22 },
  reviewAnswer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 8,
    padding: 10,
  },
  reviewAnswerText: { fontSize: 14, flex: 1 },
  reviewExp: { fontSize: 14, lineHeight: 21 },
  finishActions: { width: "100%", gap: 10, marginTop: 8 },
  retakeBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    borderRadius: 14,
    paddingVertical: 16,
  },
  retakeBtnText: { fontSize: 17, color: "#fff" },
  doneBtn: {
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 14,
    paddingVertical: 14,
  },
  doneBtnText: { fontSize: 16 },
});
