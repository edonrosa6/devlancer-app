// app/index.tsx
import { useAuth } from "@/context/AuthContext"; // opcional si quieres mandar directo a tabs
import { Redirect } from "expo-router";
import React from "react";
import { ActivityIndicator, View } from "react-native";
const BG = "#0B0F17";

export default function Index() {
  const [ready, setReady] = React.useState(false);
  const { user, loading } = useAuth(); // si no quieres usar esto, quítalo y manda siempre a /login


  if (!ready || loading) {
    return (
      <View style={{ flex: 1, backgroundColor: BG, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  return user ? <Redirect href="/(tabs)" /> : <Redirect href="/(auth)/login" />;
}
