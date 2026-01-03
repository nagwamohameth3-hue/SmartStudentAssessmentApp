import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../context/AuthContext";

export default function StudentProfileScreen() {
  const { user, signOut, setUser } = useAuth();

  const [name, setName] = useState(user?.name || "");
  const [gender, setGender] = useState(user?.gender || "Male");
  const [studentId, setStudentId] = useState(user?.studentId || "ST-0001");
  const [phone, setPhone] = useState(user?.phone || "");

  const save = () => {
    // demo save (local)
    setUser?.({ ...(user || {}), name, gender, studentId, phone });
  };

  const Chip = ({ label, active, onPress }) => (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}
      style={{ paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999, backgroundColor: active ? "#5B21B6" : "#EEF2FF", marginRight: 8 }}>
      <Text style={{ color: active ? "#fff" : "#4338CA", fontWeight: "900" }}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F6F7FB" }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 28 }}>
        <Text style={{ fontSize: 22, fontWeight: "900", color: "#111827" }}>Profile</Text>
        <Text style={{ marginTop: 6, color: "#64748B" }}>Your student information</Text>

        <View style={{ marginTop: 16, backgroundColor: "#FFFFFF", borderRadius: 24, padding: 16, borderWidth: 1, borderColor: "#EEF2FF" }}>
          <Text style={{ fontWeight: "900", color: "#0F172A" }}>Name</Text>
          <TextInput value={name} onChangeText={setName} placeholder="Student name" placeholderTextColor="#94A3B8"
            style={{ marginTop: 8, backgroundColor: "#F8FAFC", borderRadius: 16, padding: 12, borderWidth: 1, borderColor: "#E5E7EB", color: "#0F172A" }} />

          <Text style={{ fontWeight: "900", color: "#0F172A", marginTop: 12 }}>Gender</Text>
          <View style={{ flexDirection: "row", marginTop: 8 }}>
            <Chip label="Male" active={gender === "Male"} onPress={() => setGender("Male")} />
            <Chip label="Female" active={gender === "Female"} onPress={() => setGender("Female")} />
          </View>

          <Text style={{ fontWeight: "900", color: "#0F172A", marginTop: 12 }}>Student ID</Text>
          <TextInput value={studentId} onChangeText={setStudentId} placeholder="ST-0001" placeholderTextColor="#94A3B8"
            style={{ marginTop: 8, backgroundColor: "#F8FAFC", borderRadius: 16, padding: 12, borderWidth: 1, borderColor: "#E5E7EB", color: "#0F172A" }} />

          <Text style={{ fontWeight: "900", color: "#0F172A", marginTop: 12 }}>Phone</Text>
          <TextInput value={phone} onChangeText={setPhone} placeholder="+252..." placeholderTextColor="#94A3B8"
            style={{ marginTop: 8, backgroundColor: "#F8FAFC", borderRadius: 16, padding: 12, borderWidth: 1, borderColor: "#E5E7EB", color: "#0F172A" }} />

          <TouchableOpacity onPress={save} activeOpacity={0.9}
            style={{ marginTop: 16, backgroundColor: "#5B21B6", borderRadius: 999, paddingVertical: 14, alignItems: "center" }}>
            <Text style={{ color: "#fff", fontWeight: "900" }}>Save Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={signOut} activeOpacity={0.9}
            style={{ marginTop: 12, backgroundColor: "#0F172A", borderRadius: 999, paddingVertical: 14, alignItems: "center" }}>
            <Text style={{ color: "#fff", fontWeight: "900" }}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
