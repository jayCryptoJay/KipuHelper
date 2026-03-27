import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams, useNavigation } from "expo-router";
import React, { useEffect } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";

import Colors from "@/constants/colors";
import { STEP_GUIDES } from "@/constants/kipuContent";

const CATEGORY_COLORS: Record<string, string> = {
  Admissions: "#0A7EA4",
  Insurance: "#3B82F6",
  Navigation: "#8B5CF6",
  Discharge: "#10B981",
};

export default function GuideDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = isDark ? Colors.dark : Colors.light;
  const navigation = useNavigation();

  const guide = STEP_GUIDES.find((g) => g.id === id);

  useEffect(() => {
    if (guide) {
      navigation.setOptions({ headerTitle: guide.title });
    }
  }, [guide]);

  if (!guide) {
    return (
      <View style={[styles.empty, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.textSecondary, fontFamily: "Inter_400Regular" }}>
          Guide not found
        </Text>
      </View>
    );
  }

  const accent = CATEGORY_COLORS[guide.category] || colors.tint;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Guide Header */}
      <View style={[styles.guideHeader, { backgroundColor: accent + "15", borderColor: accent + "40" }]}>
        <View style={[styles.iconBox, { backgroundColor: accent }]}>
          <Feather name={guide.icon as any} size={24} color="#fff" />
        </View>
        <View style={styles.headerText}>
          <View style={[styles.catBadge, { backgroundColor: accent + "22" }]}>
            <Text style={[styles.catText, { color: accent, fontFamily: "Inter_600SemiBold" }]}>
              {guide.category}
            </Text>
          </View>
          <Text style={[styles.guideTitle, { color: colors.text, fontFamily: "Inter_700Bold" }]}>
            {guide.title}
          </Text>
          <Text style={[styles.guideDesc, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
            {guide.description}
          </Text>
          <Text style={[styles.stepCountText, { color: accent, fontFamily: "Inter_500Medium" }]}>
            {guide.steps.length} steps
          </Text>
        </View>
      </View>

      {/* Steps */}
      {guide.steps.map((step, index) => (
        <View key={step.stepNumber} style={styles.stepWrapper}>
          {/* Connector line */}
          {index < guide.steps.length - 1 && (
            <View style={[styles.connector, { backgroundColor: colors.border }]} />
          )}
          <View style={styles.stepRow}>
            {/* Step number bubble */}
            <View style={[styles.stepBubble, { backgroundColor: accent }]}>
              <Text style={[styles.stepNum, { fontFamily: "Inter_700Bold" }]}>
                {step.stepNumber}
              </Text>
            </View>
            <View style={styles.stepContent}>
              <View style={[styles.stepCard, { backgroundColor: colors.card }]}>
                <Text style={[styles.stepTitle, { color: colors.text, fontFamily: "Inter_600SemiBold" }]}>
                  {step.title}
                </Text>
                <Text style={[styles.stepDetail, { color: colors.textSecondary, fontFamily: "Inter_400Regular" }]}>
                  {step.detail}
                </Text>
                {step.tip && (
                  <View style={[styles.tipBox, { backgroundColor: colors.tintLight, borderLeftColor: accent }]}>
                    <Feather name="info" size={13} color={accent} />
                    <Text style={[styles.tipText, { color: colors.text, fontFamily: "Inter_400Regular" }]}>
                      {step.tip}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        </View>
      ))}

      {/* Done section */}
      <View style={[styles.doneCard, { backgroundColor: colors.successLight }]}>
        <Feather name="check-circle" size={24} color={colors.success} />
        <Text style={[styles.doneText, { color: colors.success, fontFamily: "Inter_600SemiBold" }]}>
          End of Guide
        </Text>
        <Text style={[styles.doneSub, { color: colors.success + "BB", fontFamily: "Inter_400Regular" }]}>
          You've reviewed all {guide.steps.length} steps
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingBottom: 60 },
  empty: { flex: 1, justifyContent: "center", alignItems: "center" },
  guideHeader: {
    borderRadius: 16,
    padding: 18,
    marginBottom: 28,
    borderWidth: 1,
    gap: 14,
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  headerText: { gap: 6 },
  catBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  catText: { fontSize: 12, letterSpacing: 0.3 },
  guideTitle: { fontSize: 22, letterSpacing: -0.3 },
  guideDesc: { fontSize: 15, lineHeight: 22 },
  stepCountText: { fontSize: 13 },
  stepWrapper: {
    paddingLeft: 24,
    position: "relative",
    marginBottom: 0,
  },
  connector: {
    position: "absolute",
    left: 37,
    top: 44,
    width: 2,
    height: "100%",
    zIndex: 0,
  },
  stepRow: {
    flexDirection: "row",
    gap: 14,
    marginBottom: 14,
    alignItems: "flex-start",
  },
  stepBubble: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 14,
    zIndex: 1,
  },
  stepNum: { fontSize: 13, color: "#fff" },
  stepContent: { flex: 1 },
  stepCard: {
    borderRadius: 14,
    padding: 16,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  stepTitle: { fontSize: 16, marginBottom: 8 },
  stepDetail: { fontSize: 14, lineHeight: 22, marginBottom: 4 },
  tipBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    marginTop: 10,
    borderLeftWidth: 3,
    paddingLeft: 10,
    paddingVertical: 6,
    borderRadius: 4,
  },
  tipText: { flex: 1, fontSize: 13, lineHeight: 19 },
  doneCard: {
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    gap: 8,
    marginTop: 8,
    marginBottom: 20,
  },
  doneText: { fontSize: 18 },
  doneSub: { fontSize: 14 },
});
