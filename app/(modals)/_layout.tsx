import { Stack } from "expo-router";

export default function ModalsLayout() {
  return (
    <Stack screenOptions={{ presentation: "modal", headerShown: true }}>
      <Stack.Screen name="modal" options={{ title: "Modal" }} />
    </Stack>
  );
}
