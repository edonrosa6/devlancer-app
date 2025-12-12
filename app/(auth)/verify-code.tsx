// app/(auth)/verify-code.tsx
import { COLOR } from "@/constants/theme";
import { useRouter } from "expo-router";
import React from "react";
import {
    Keyboard,
    Platform,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const CODE_LEN = 4;
const RESEND_SECONDS = 30;

export default function VerifyCode() {
  const router = useRouter();
  const [code, setCode] = React.useState(""); // guardamos todo aquí (soporta pegar)
  const [error, setError] = React.useState<string | null>(null);
  const [timer, setTimer] = React.useState(RESEND_SECONDS);
  const [loading, setLoading] = React.useState(false);

  const inputRef = React.useRef<TextInput>(null);

  // Count down para reenviar
  React.useEffect(() => {
    if (timer <= 0) return;
    const id = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [timer]);

  const focusHiddenInput = () => {
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const onChange = (txt: string) => {
    // Solo números, limitar a 4
    const digits = txt.replace(/\D/g, "").slice(0, CODE_LEN);
    setCode(digits);
    setError(null);
  };

  const onKeyPress = (e: any) => {
    if (e.nativeEvent.key === "Backspace" && code.length > 0) {
      setCode((c) => c.slice(0, -1));
    }
  };

  const verify = async () => {
    if (code.length !== CODE_LEN) return;
    try {
      setLoading(true);
      Keyboard.dismiss();

      // TODO: llama a tu API real de verificación
      await new Promise((r) => setTimeout(r, 700));

      // Simulación: acepta 1234
      if (code !== "1234") throw new Error("Código incorrecto");

      // OK → navega a donde quieras (tabs o siguiente paso)
      router.replace("/(tabs)");
    } catch (err: any) {
      setError(err?.message || "Error al verificar el código");
      setCode("");
      focusHiddenInput();
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    if (timer > 0) return;
    try {
      setError(null);
      setTimer(RESEND_SECONDS);
      // TODO: hit a tu endpoint para reenviar OTP
      await new Promise((r) => setTimeout(r, 500));
    } catch {
      setError("No se pudo reenviar el código, inténtalo de nuevo.");
      setTimer(0);
    }
  };

  // Render de las “cajas” del código
  const Boxes = () => {
    const chars = code.split("");
    return (
      <TouchableOpacity
        activeOpacity={1}
        style={styles.boxRow}
        onPress={focusHiddenInput}
        accessibilityRole="button"
        accessibilityLabel="Campo de código de verificación"
      >
        {Array.from({ length: CODE_LEN }).map((_, i) => {
          const ch = chars[i] ?? "";
          const isActive = i === chars.length; // siguiente caja a llenar
          return (
            <View
              key={i}
              style={[
                styles.box,
                isActive && styles.boxActive,
                !!error && styles.boxError,
              ]}
            >
              <Text style={styles.boxText}>{ch}</Text>
            </View>
          );
        })}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.title}>Verifica tu código</Text>
      <Text style={styles.subtitle}>
        Ingresa el código de 4 dígitos que enviamos a tu correo o teléfono.
      </Text>

      <Boxes />

      {/* Input “oculto” que realmente captura el texto */}
      <TextInput
        ref={inputRef}
        value={code}
        onChangeText={onChange}
        onKeyPress={onKeyPress}
        keyboardType={Platform.OS === "ios" ? "number-pad" : "numeric"}
        textContentType="oneTimeCode"
        maxLength={CODE_LEN}
        autoFocus
        style={styles.hiddenInput}
        caretHidden
        importantForAutofill="yes"
        returnKeyType="done"
        onSubmitEditing={verify}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity
        activeOpacity={0.9}
        style={[styles.button, code.length !== CODE_LEN && styles.buttonDisabled]}
        onPress={verify}
        disabled={loading || code.length !== CODE_LEN}
      >
        <Text style={styles.buttonText}>
          {loading ? "Verificando..." : "Confirmar"}
        </Text>
      </TouchableOpacity>

      <View style={styles.resendRow}>
        {timer > 0 ? (
          <Text style={styles.resendText}>Reenviar código en {timer}s</Text>
        ) : (
          <TouchableOpacity onPress={resend} activeOpacity={0.8}>
            <Text style={[styles.resendText, { color: COLOR.accent }]}>
              Reenviar código
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity
        onPress={() => router.back()}
        style={styles.backLink}
        activeOpacity={0.7}
      >
        <Text style={styles.backText}>Cambiar email/teléfono</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLOR.bg, paddingHorizontal: 24, justifyContent: "center" },
  title: { color: COLOR.text, fontSize: 28, fontWeight: "800", textAlign: "center" },
  subtitle: {
    color: COLOR.dim,
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 28,
    lineHeight: 20,
  },

  error: {
    color: COLOR.red
  },
  boxRow: { flexDirection: "row", justifyContent: "center", gap: 12, marginBottom: 10 },
  box: {
    width: 62, height: 62, borderRadius: 12,
    backgroundColor: COLOR.surface,
    borderWidth: 1, borderColor: COLOR.border,
    alignItems: "center", justifyContent: "center",
  },
  boxActive: { borderColor: COLOR.primary, shadowColor: COLOR.primary, shadowOpacity: 0.4, shadowRadius: 8 },
  boxError: { borderColor: "rgba(239,68,68,0.7)" },
  boxText: { color: COLOR.text, fontSize: 22, fontWeight: "700" },

  hiddenInput: {
    // ocupa poco espacio pero queda accesible
    position: "absolute", opacity: 0, height: 1, width: 1,
  },

  button: {
    marginTop: 16,
    backgroundColor: COLOR.accent,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: "#001018", fontSize: 16, fontWeight: "800", textTransform: "uppercase" },

  resendRow: { alignItems: "center", marginTop: 14 },
  resendText: { color: COLOR.dim, fontSize: 13.5 },

  backLink: { alignItems: "center", marginTop: 24 },
  backText: { color: COLOR.primary, fontWeight: "600" },
});
