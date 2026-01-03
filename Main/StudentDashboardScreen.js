// Main/StudentDashboardScreen.js
import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useAuth } from "../context/AuthContext";

const StudentDashboardScreen = ({ navigation }) => {
  const { user, logout } = useAuth();

  // fake stats & tasks
  const pendingCount = 1;
  const completedCount = 0;

  const upcomingTasks = [
    {
      id: "1",
      type: "QUIZ",
      title: "Quiz 1: Programming Basics",
      course: "Intro to Computer Science",
      timeLabel: "15 mins",
    },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#0f172a" }}>
      <ScrollView
        style={{ flex: 1, paddingHorizontal: 16, paddingTop: 60 }}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        {/* Top bar */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 16,
            justifyContent: "space-between",
          }}
        >
          <Text style={{ color: "white", fontSize: 18, fontWeight: "600" }}>
            EduAssess
          </Text>

          <TouchableOpacity
            onPress={logout}
            style={{
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 999,
              backgroundColor: "rgba(15,23,42,0.7)",
            }}
          >
            <Text style={{ color: "white", fontSize: 12 }}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* White card area */}
        <View
          style={{
            backgroundColor: "white",
            borderRadius: 24,
            paddingHorizontal: 20,
            paddingVertical: 24,
          }}
        >
          {/* Greeting */}
          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 13, color: "#6b7280" }}>Hello,</Text>
            <Text
              style={{
                fontSize: 22,
                fontWeight: "700",
                color: "#111827",
                marginTop: 2,
              }}
            >
              {user?.name || "Student"}!
            </Text>
            <Text style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>
              Ready to tackle your assessments?
            </Text>
          </View>

          {/* Stats row */}
          <View
            style={{
              flexDirection: "row",
              gap: 12,
              marginBottom: 20,
            }}
          >
            <View
              style={{
                flex: 1,
                backgroundColor: "#eef2ff",
                borderRadius: 16,
                padding: 12,
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "600",
                  color: "#4f46e5",
                  marginBottom: 8,
                }}
              >
                PENDING
              </Text>
              <Text
                style={{
                  fontSize: 26,
                  fontWeight: "700",
                  color: "#111827",
                }}
              >
                {pendingCount}
              </Text>
            </View>

            <View
              style={{
                flex: 1,
                backgroundColor: "#ecfdf5",
                borderRadius: 16,
                padding: 12,
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "600",
                  color: "#059669",
                  marginBottom: 8,
                }}
              >
                COMPLETED
              </Text>
              <Text
                style={{
                  fontSize: 26,
                  fontWeight: "700",
                  color: "#111827",
                }}
              >
                {completedCount}
              </Text>
            </View>
          </View>

          {/* Upcoming tasks header */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#111827",
              }}
            >
              Upcoming Tasks
            </Text>
            <Text
              style={{ fontSize: 12, color: "#4f46e5" }}
              onPress={() => {}}
            >
              View all
            </Text>
          </View>

          {/* Upcoming task card */}
          {upcomingTasks.map((task) => (
            <View
              key={task.id}
              style={{
                backgroundColor: "#f9fafb",
                borderRadius: 16,
                padding: 14,
                borderWidth: 1,
                borderColor: "#e5e7eb",
                marginBottom: 16,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 8,
                  alignItems: "center",
                }}
              >
                <View
                  style={{
                    backgroundColor: "#eef2ff",
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderRadius: 999,
                  }}
                >
                  <Text
                    style={{ fontSize: 11, fontWeight: "700", color: "#4f46e5" }}
                  >
                    {task.type}
                  </Text>
                </View>
                <Text style={{ fontSize: 11, color: "#6b7280" }}>
                  {task.timeLabel}
                </Text>
              </View>

              <Text
                style={{
                  fontSize: 15,
                  fontWeight: "600",
                  color: "#111827",
                  marginBottom: 4,
                }}
              >
                {task.title}
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  color: "#6b7280",
                  marginBottom: 12,
                }}
              >
                {task.course}
              </Text>

              <TouchableOpacity
                style={{
                  backgroundColor: "#4f46e5",
                  borderRadius: 999,
                  paddingVertical: 10,
                  alignItems: "center",
                }}
                onPress={() => {
                  // later: navigate to Assessment screen
                }}
              >
                <Text
                  style={{
                    color: "white",
                    fontWeight: "600",
                    fontSize: 14,
                  }}
                >
                  Start Assessment
                </Text>
              </TouchableOpacity>
            </View>
          ))}

          {/* Placeholder for Recent Scores */}
          <Text
            style={{
              marginTop: 8,
              fontSize: 14,
              fontWeight: "600",
              color: "#111827",
            }}
          >
            Recent Scores
          </Text>
          <Text style={{ fontSize: 13, color: "#9ca3af", marginTop: 4 }}>
            Your latest quiz and exam results will appear here.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default StudentDashboardScreen;
