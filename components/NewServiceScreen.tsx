import { COLOR } from "@/constants/theme";
import { createService } from "@/features/services/createService"; // o donde lo pusiste
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function NewServiceScreen() {
  const router = useRouter();

  const [titulo, setTitulo] = useState("");
  const [precio, setPrecio] = useState("");
  const [categoria, setCategoria] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!titulo || !precio) {
      setError("Pon al menos título y precio.");
      return;
    }

    setLoading(true);
    setError(null);

    const { error } = await createService({
      titulo,
      precio: Number(precio),
      categoria: categoria || null,
    });

    setLoading(false);

    if (error) {
      setError(error.message || "Error creando servicio");
      return;
    }

    alert("Servicio creado ✅");
    router.replace("/(tabs)"); // o donde tengas tu Home
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nuevo servicio</Text>

      <TextInput
        style={styles.input}
        placeholder="Título"
        placeholderTextColor="#889"
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        style={styles.input}
        placeholder="Precio"
        placeholderTextColor="#889"
        value={precio}
        onChangeText={setPrecio}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Categoría (opcional)"
        placeholderTextColor="#889"
        value={categoria}
        onChangeText={setCategoria}
      />

      {errorMsg && <Text style={styles.error}>{errorMsg}</Text>}

      <TouchableOpacity
        style={[styles.button, loading && { opacity: 0.6 }]}
        onPress={handleSave}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#001018" />
        ) : (
          <Text style={styles.buttonText}>Publicar</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, backgroundColor:"#050711", padding:25, justifyContent:"center" },
  title:{ color:"white", fontSize:24, fontWeight:"800", marginBottom:24 },
  input:{ color:"white", backgroundColor:"#111829", borderRadius:10, padding:12, borderWidth:1, borderColor:"#243045", marginBottom:12 },
  button:{ backgroundColor:COLOR.accent, padding:14, borderRadius:12, marginTop:8, alignItems:"center" },
  buttonText:{ color:"#001018", fontWeight:"800", fontSize:16 },
  error:{ color:"#ff5070", marginBottom:10 },
});
