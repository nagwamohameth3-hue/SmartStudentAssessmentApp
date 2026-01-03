// screens/StudentNotesScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import client from "../src/config/client";

const StudentNotesScreen = () => {
  const [topic, setTopic] = useState("");
  const [content, setContent] = useState("");
  const [aiNotes, setAiNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]); // session history

  const handleGenerateNotes = async () => {
    if (!topic && !content) {
      setError("Fadlan geli topic ama qoraal.");
      return;
    }
    setError("");
    setAiNotes("");
    setLoading(true);

    try {
      const res = await client.post("/ai/notes", {
        title: topic,
        description: content || topic,
        level: "undergraduate",
        focus: "lecture notes and summary",
      });

      const notes = res.data.notes;
      setAiNotes(notes);
      setHistory((prev) => [
        {
          id: Date.now().toString(),
          topic: topic || "Untitled",
          preview: notes.slice(0, 120) + "...",
        },
        ...prev,
      ]);
    } catch (err) {
      console.log("Notes AI error", err?.response?.data || err.message);
      setError(
        err?.response?.data?.message ||
          "Notes lama soo saarin. Isku day mar kale."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f3f4f6" }}>
      <ScrollView
        style={{ flex: 1, paddingHorizontal: 16, paddingTop: 50 }}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        <Text style={{ fontSize: 18, fontWeight: "600", color: "#111827" }}>
          Notes & Summary
        </Text>

        <View
          style={{
            backgroundColor: "#ffffff",
            borderRadius: 24,
            marginTop: 16,
            padding: 16,
          }}
        >
          <Text style={{ fontSize: 13, color: "#6b7280", marginBottom: 10 }}>
            Geli topic ka cashirka ama paste garee qoraalka, AI ayaa kuu
            diyaarinaya notes iyo summary.
          </Text>

          <Text style={{ fontSize: 13, marginBottom: 4 }}>Topic</Text>
          <TextInput
            style={{
              borderWidth: 1,
              borderColor: "#e5e7eb",
              borderRadius: 10,
              paddingHorizontal: 10,
              paddingVertical: 8,
              marginBottom: 10,
            }}
            placeholder="e.g. Recursion in algorithms"
            value={topic}
            onChangeText={setTopic}
          />

          <Text style={{ fontSize: 13, marginBottom: 4 }}>
            Lecture text (optional)
          </Text>
          <TextInput
            style={{
              borderWidth: 1,
              borderColor: "#e5e7eb",
              borderRadius: 10,
              paddingHorizontal: 10,
              paddingVertical: 8,
              minHeight: 100,
              textAlignVertical: "top",
            }}
            multiline
            placeholder="Paste notes, textbook paragraphs, etc..."
            value={content}
            onChangeText={setContent}
          />

          <TouchableOpacity
            style={{
              marginTop: 14,
              backgroundColor: "#4f46e5",
              borderRadius: 999,
              paddingVertical: 10,
              alignItems: "center",
              flexDirection: "row",
              justifyContent: "center",
              opacity: loading ? 0.7 : 1,
            }}
            onPress={handleGenerateNotes}
            disabled={loading}
          >
            {loading && (
              <ActivityIndicator
                size="small"
                color="#ffffff"
                style={{ marginRight: 8 }}
              />
            )}
            <Text
              style={{ color: "#ffffff", fontWeight: "600", fontSize: 14 }}
            >
              Generate Notes & Summary
            </Text>
          </TouchableOpacity>

          {error ? (
            <Text
              style={{
                marginTop: 8,
                color: "#b91c1c",
                fontSize: 13,
              }}
            >
              {error}
            </Text>
          ) : null}
        </View>

        {/* AI result */}
        <View
          style={{
            backgroundColor: "#ffffff",
            borderRadius: 24,
            marginTop: 16,
            padding: 16,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#111827",
              marginBottom: 6,
            }}
          >
            AI Notes
          </Text>
          {aiNotes ? (
            <Text style={{ fontSize: 13, color: "#111827" }}>{aiNotes}</Text>
          ) : (
            <Text style={{ fontSize: 13, color: "#9ca3af" }}>
              Notes-ka AI-ga ayaa halkan ka soo muuqan doona.
            </Text>
          )}
        </View>

        {/* Simple session history */}
        <View
          style={{
            backgroundColor: "#ffffff",
            borderRadius: 24,
            marginTop: 16,
            padding: 16,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#111827",
              marginBottom: 6,
            }}
          >
            Recent Sessions
          </Text>
          {history.length === 0 ? (
            <Text style={{ fontSize: 13, color: "#9ca3af" }}>
              Casharradii hore weli lama kaydin (history-kan waa session kaliya;
              haddii app-ka xirmo way lumayaan ilaa backend laga dhigo).
            </Text>
          ) : (
            history.map((h) => (
              <View
                key={h.id}
                style={{
                  paddingVertical: 8,
                  borderBottomWidth: 1,
                  borderBottomColor: "#e5e7eb",
                }}
              >
                <Text
                  style={{ fontSize: 13, fontWeight: "600", color: "#111827" }}
                >
                  {h.topic}
                </Text>
                <Text style={{ fontSize: 12, color: "#6b7280" }}>
                  {h.preview}
                </Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default StudentNotesScreen;
