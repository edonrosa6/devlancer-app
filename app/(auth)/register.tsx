import { COLOR } from "@/constants/theme";
import { supabase } from "@/lib/supabase"; // 👈 importa supabase
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function RegisterScreen() {
  const router = useRouter();

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setError] = useState<string | null>(null);

  const handleCreateAccount = async () => {
    if (!email || !password || !nombre) {
      setError("Llena todos los campos 🫠");
      return;
    }

    setLoading(true);
    setError(null);

    // 1) Crear usuario en Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    console.log("SIGNUP DATA:", JSON.stringify(data, null, 2));

    if (error) {
      console.log("❌ Error en signUp:", error.message);
      setError(error.message || "Error creando cuenta");
      setLoading(false);
      return;
    }

    const user = data.user;
    console.log("USER ID DESDE APP:", user?.id);

    
    if (!user) {
      console.log("❌ No se devolvió `user` en signUp");
      setError("No se pudo crear el usuario");
      setLoading(false);
      return;
    }

    // 2) Crear perfil con el MISMO id del usuario
    const { error: profileError } = await supabase.from("profiles").insert({
      id: user.id,   // 👈 aquí se conecta con auth.users
      nombre,
    });

    if (profileError) {
      console.log("❌ Error creando profile:", profileError.message);
      setError(profileError.message || "Error creando el perfil");
      setLoading(false);
      return;
    }

    setLoading(false);
    alert("Cuenta creada 🎉");
    router.replace("/login"); // vuelve al login
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Crear cuenta</Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre completo"
        placeholderTextColor="#889"
        value={nombre}
        onChangeText={setNombre}
      />
      <TextInput
        style={styles.input}
        placeholder="Correo"
        placeholderTextColor="#889"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        placeholderTextColor="#889"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {errorMsg && <Text style={styles.error}>{errorMsg}</Text>}

      <TouchableOpacity
        style={[styles.button, loading && { opacity: 0.6 }]}
        onPress={handleCreateAccount}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#001018" />
        ) : (
          <Text style={styles.buttonText}>Registrarme</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.replace("/login")}>
        <Text style={styles.link}>Ya tengo cuenta → iniciar sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, backgroundColor:"#050711", padding:25, justifyContent:"center" },
  title:{ color:"white", fontSize:26, fontWeight:"800", marginBottom:30 },
  input:{ color:"white", backgroundColor:"#111829", borderRadius:10, padding:12, borderWidth:1, borderColor:"#243045", marginBottom:12 },
  button:{ backgroundColor:COLOR.accent, padding:14, borderRadius:12, marginTop:8, alignItems:"center" },
  buttonText:{ color:"#001018", fontWeight:"800", fontSize:16 },
  link:{ color:"#38bdf8", textAlign:"center", marginTop:18 },
  error:{ color:"#ff5070", marginBottom:10 },
});
