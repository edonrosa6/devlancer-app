import { COLOR } from "@/constants/theme";
import { supabase } from "@/lib/supabase";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = async () => {
    if (!email || !password) {
      setErrorMsg("Llena tu correo y contraseña.");
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setErrorMsg(error.message || "Error al iniciar sesión.");
      return;
    }

    // Aquí rediriges a tu pantalla principal
    router.replace("/(tabs)");
  };

  const goToRegister = () => {
    router.push("/register");
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Estrellas de fondo */}
      <View style={styles.stars}>
        {[...Array(70)].map((_, i) => (
          <View
            key={i}
            style={{
              position: "absolute",
              width: 2,
              height: 2,
              borderRadius: 2,
              backgroundColor: "#ffffff20",
              top: Math.random() * height,
              left: Math.random() * width,
            }}
          />
        ))}
      </View>

      {/* Overlay sutil */}
      <View style={styles.overlay} />

      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* Encabezado */}
        <View style={styles.header}>
          <Text style={styles.badge}>Neural Systems</Text>
          <Text style={styles.title}>Bienvenido de nuevo</Text>
          <Text style={styles.subtitle}>
            Conéctate para crear, publicar y gestionar tus servicios inteligentes.
          </Text>
        </View>

        {/* Card del formulario */}
        <View style={styles.card}>
          <Text style={styles.label}>Correo electrónico</Text>
          <TextInput
            placeholder="tu@correo.com"
            placeholderTextColor="#8E9BB3"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Contraseña</Text>
          <TextInput
            placeholder="••••••••"
            placeholderTextColor="#8E9BB3"
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {errorMsg && <Text style={styles.error}>{errorMsg}</Text>}

          <TouchableOpacity
            style={[styles.button, loading && { opacity: 0.7 }]}
            activeOpacity={0.9}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#001018" />
            ) : (
              <Text style={styles.buttonText}>Iniciar sesión</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryBtn} onPress={goToRegister}>
            <Text style={styles.secondaryText}>
              ¿Aún no tienes cuenta?{" "}
              <Text style={{ color: COLOR.accent, fontWeight: "700" }}>
                Crear cuenta
              </Text>
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050711",
  },
  stars: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#050711aa",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  header: {
    marginBottom: 28,
  },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLOR.accent + "55",
    color: COLOR.accent,
    fontSize: 12,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#E6EDF7",
  },
  subtitle: {
    color: "#A7B1C2",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6,
  },
  card: {
    backgroundColor: "#0C1220ee",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#1B2338",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  label: {
    color: "#CAD4EE",
    fontSize: 13,
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    backgroundColor: "#050A16",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#202944",
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "#E6EDF7",
    fontSize: 14,
  },
  error: {
    color: "#FF6B81",
    marginTop: 10,
    fontSize: 13,
  },
  button: {
    backgroundColor: COLOR.accent,
    borderRadius: 14,
    paddingVertical: 14,
    marginTop: 20,
    alignItems: "center",
    shadowColor: COLOR.accent,
    shadowOpacity: 0.6,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  buttonText: {
    color: "#001018",
    fontSize: 15,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  secondaryBtn: {
    marginTop: 16,
    alignItems: "center",
  },
  secondaryText: {
    color: "#8490A8",
    fontSize: 13,
  },
});
