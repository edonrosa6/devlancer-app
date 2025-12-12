// app/_layout.tsx
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { Stack, useRootNavigationState, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();
  const rootNav = useRootNavigationState();

  const rootSegment = segments[0];
  const firstGroup = Array.isArray(rootSegment) ? rootSegment[0] : rootSegment; 
  // firstGroup será "(auth)" o "(tabs)"

  useEffect(() => {
    if (loading || !rootNav?.key) return;

    const inAuth = firstGroup === "(auth)";

    // No hay usuario y no estoy en auth -> mándame al login
    if (!user && !inAuth) {
      router.replace("/(auth)/login");
      return;
    }

    // Sí hay usuario y estoy en auth -> mándame a las tabs
    if (user && inAuth) {
      router.replace("/(tabs)");
      return;
    }
  }, [firstGroup, user, loading, rootNav?.key]);

  if (loading || !rootNav?.key) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#0B0F17" }}>
        <ActivityIndicator size="small" />
      </View>
    );
  }

  return <>{children}</>;
}


export default function RootLayout() {
  return (
    <AuthProvider>
      <AuthGate>
        <Stack screenOptions={{ headerShown: false }} initialRouteName="(auth)">
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="(stack)" />
          <Stack.Screen name="(modals)" />
        </Stack>
        <StatusBar style="light" />
      </AuthGate>
    </AuthProvider>
  );
}
