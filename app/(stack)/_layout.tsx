import { Stack } from "expo-router";

export default function CategoriesLayout() {
  return (
    <Stack screenOptions={{ presentation: "modal", headerShown: true }}>
      <Stack.Screen name="categories" options={{ title: "Categorías" }} />
    </Stack>
  );
}
