import { COLOR } from "@/constants/theme";
import { useAuth } from "@/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  Alert,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile() {
  const router = useRouter();
  const [userName, setUserName] = useState("Edson Rosales");
  const [refreshing, setRefreshing] = useState(false);
  const { signOut } = useAuth();

  // Simula recarga de datos
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    setTimeout(() => {
      console.log("🔄 Datos recargados");
      setRefreshing(false);
    }, 1500);
  }, []);

  const handleLogout = async () => {
    Alert.alert("Cerrar sesión", "¿Seguro que quieres salir?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Salir",
        style: "destructive",
        onPress: async () => {
          await signOut();
        },
      },
    ]);
  };

  const Item = ({ icon, label, onPress }: any) => (
    <TouchableOpacity style={styles.item} activeOpacity={0.8} onPress={onPress}>
      <View style={styles.row}>
        <Ionicons name={icon} size={22} color={COLOR.primary} style={styles.iconLeft} />
        <Text style={styles.label}>{label}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={COLOR.dim} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingVertical: 30 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={COLOR.primary}
            colors={[COLOR.primary]}
            progressBackgroundColor={COLOR.card}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Ionicons name="person-circle-outline" size={80} color={COLOR.primary} />
          <Text style={styles.name}>{userName}</Text>
          <Text style={styles.email}>edson@correo.com</Text>
        </View>

        {/* Sección: Cuenta */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cuenta</Text>
          <Item icon="person-outline" label="Información Personal" onPress={() => {}} />
          <Item icon="settings-outline" label="Configuración" onPress={() => {}} />
          <Item icon="notifications-outline" label="Notificaciones" onPress={() => {}} />
        </View>

                {/* Sección: Servicios */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Servicios</Text>

          <Item
            icon="briefcase-outline"
            label="Crear nuevo servicio"
            onPress={() => router.push("/(tabs)/create-service")}
          />

          {/* Si después quieres, puedes agregar este también */}
          {/* <Item
            icon="list-outline"
            label="Mis servicios"
            onPress={() => router.push("/my-services")}
          /> */}
        </View>


        {/* Sección: Soporte */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Soporte</Text>
          <Item icon="help-circle-outline" label="Centro de Ayuda" onPress={() => {}} />
          <Item icon="document-text-outline" label="Términos y Condiciones" onPress={() => {}} />
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logout} activeOpacity={0.8} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={22} color={COLOR.red} />
          <Text style={styles.logoutText}>Cerrar sesión</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLOR.bg,
  },
  container: {
    flex: 1,
    backgroundColor: COLOR.bg,
    paddingHorizontal: 18,
  },
  header: {
    alignItems: "center",
    marginBottom: 30,
  },
  name: {
    color: COLOR.text,
    fontSize: 20,
    fontWeight: "800",
    marginTop: 8,
  },
  email: {
    color: COLOR.dim,
    fontSize: 13,
  },
  section: {
    backgroundColor: COLOR.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLOR.border,
    marginBottom: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  sectionTitle: {
    color: COLOR.dim,
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 8,
    marginLeft: 4,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: COLOR.border,
    paddingVertical: 14,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconLeft: {
    marginRight: 10,
  },
  label: {
    color: COLOR.text,
    fontSize: 15,
    fontWeight: "600",
  },
  logout: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 10,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLOR.red,
    backgroundColor: "rgba(239,68,68,0.1)",
  },
  logoutText: {
    color: COLOR.red,
    fontWeight: "700",
    fontSize: 15,
  },
});
