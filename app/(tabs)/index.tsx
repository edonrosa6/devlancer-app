import { Gig } from "@/components/GigCard";
import { Section } from "@/components/Section";
import { GigSkeletonRow, ServiceSkeletonRow } from "@/components/ui/Loader";
import { COLOR } from "@/constants/theme";
import { supabase } from "@/lib/supabase";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Image,
  Platform,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ServiceRow = {
  id: number;
  titulo: string;
  precio: number;
  imagen_url: string | null;
  categoria?: string | null;
  profiles?: {
    nombre: string | null;
  } | null;
};

const HEADER_TOP_SPACING = 10;
const LOGO_ROW_HEIGHT = 28;
const SEARCH_HEIGHT = 44;
const HEADER_GAP = 12;
const HEADER_HORIZONTAL = 16;

export default function HomeScreen() {
  const router = useRouter();
  const [q, setQ] = useState("");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [popularGigs, setPopularGigs] = useState<Gig[]>([]);
  const [aiGigs, setAiGigs] = useState<Gig[]>([]);

  const onSearch = () => {
    if (!q.trim()) return;
    router.push({ pathname: "/search", params: { q } as any });
  };

  const fetchServices = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("services")
        .select(`
          id,
          user_id,
          titulo,
          precio,
          imagen_url,
          categoria,
          profiles:profiles!services_user_id_fkey (
            id,
            nombre
          )
        `) 
        .order("id", { ascending: false });

      if (error) {
        console.log("Error cargando services:", error.message);
        return;
      }

      console.log("SERVICES DATA ==> ", JSON.stringify(data, null, 2));

      const rows = (data ?? []) as any[];

      const mapped: Gig[] = rows.map((s) => ({
        id: String(s.id),
        title: s.titulo,
        seller: s.profiles?.nombre || "Sin nombre",
        rating: 5,
        reviews: 0,
        price: Number(s.precio ?? 0),
        thumbnail:
          s.imagen_url ||
          "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
      }));

      setPopularGigs(mapped.slice(0, 6));

      const ai = rows.filter((s) =>
        (s.categoria || "").toLowerCase().includes("ia")
      );

      setAiGigs(
        ai.map((s) => ({
          id: String(s.id),
          title: s.titulo,
          seller: s.profiles?.nombre || "Sin nombre",
          rating: 5,
          reviews: 0,
          price: Number(s.precio ?? 0),
          thumbnail:
            s.imagen_url ||
            "https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=1200&auto=format&fit=crop",
        }))
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };


  useEffect(() => {
    fetchServices();
  }, []);

  const services = [
    { name: "Diseño de logos", icon: "color-palette-outline" },
    { name: "Artistas de IA", icon: "sparkles-outline" },
    { name: "Animación de logos", icon: "play-circle-outline" },
    { name: "Marketing digital", icon: "megaphone-outline" },
    { name: "Desarrollo web", icon: "code-slash-outline" },
    { name: "Traducción", icon: "globe-outline" },
  ];

  const insets = useSafeAreaInsets();
  const topSafe =
    Platform.OS === "android" ? StatusBar.currentHeight ?? 0 : insets.top;

  const headerTotalHeight =
    topSafe +
    HEADER_TOP_SPACING +
    LOGO_ROW_HEIGHT +
    HEADER_GAP +
    SEARCH_HEIGHT +
    12;

  const onRefresh = async () => {
    setRefreshing(true);
    fetchServices();
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLOR.bg }}>
      <StatusBar barStyle="light-content" />

      <BlurView
        intensity={40}
        tint="dark"
        style={[styles.headerBlur, { paddingTop: topSafe + HEADER_TOP_SPACING }]}
        experimentalBlurMethod="dimezisBlurView"
      >
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={() => router.replace("/")}>
            <Image resizeMode="contain" style={styles.logo} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push("/profile")}
            activeOpacity={0.8}
          >
            <Ionicons name="person-circle-outline" size={24} color={COLOR.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color={COLOR.dim} />
          <TextInput
            placeholder="Búsqueda de servicios"
            placeholderTextColor={COLOR.dim}
            style={styles.input}
            value={q}
            onChangeText={setQ}
            returnKeyType="search"
            onSubmitEditing={onSearch}
          />
          <TouchableOpacity onPress={onSearch}>
            <Ionicons name="arrow-forward-circle-outline" size={22} color={COLOR.accent} />
          </TouchableOpacity>
        </View>
      </BlurView>

      <View style={{ flex: 1, paddingTop: headerTotalHeight }}>
        {loading ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 80 }}
          >
            <ServiceSkeletonRow />
            <GigSkeletonRow />
            <GigSkeletonRow />
          </ScrollView>
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 80 }}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                tintColor={COLOR.primary}
                colors={[COLOR.primary, COLOR.accent]}
              />
            }
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Servicios populares</Text>
              <TouchableOpacity onPress={() => router.push("/categories")}>
                <Text style={styles.link}>Mostrar todo</Text>
              </TouchableOpacity>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
              {services.map((item, i) => (
                <TouchableOpacity
                  key={i}
                  style={styles.serviceCard}
                  activeOpacity={0.9}
                  onPress={() =>
                    router.push({
                      pathname: "/search",
                      params: { cat: item.name } as any,
                    })
                  }
                >
                  <View style={styles.iconBox}>
                    <Ionicons name={item.icon as any} size={26} color={COLOR.primary} />
                  </View>
                  <Text style={styles.cardText}>{item.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Section
              title="Populares ahora"
              subtitle="Lo que más contratan esta semana"
              data={popularGigs}
              onPressSeeAll={() =>
                router.push({
                  pathname: "/search",
                  params: { sort: "popular" } as any,
                })
              }
              onPressItem={(id) =>
                router.push({ pathname: "/gig/[id]", params: { id } })
              }
            />

            <Section
              title="IA & Automatización"
              subtitle="Dale turbo a tus procesos"
              data={aiGigs}
              onPressSeeAll={() =>
                router.push({ pathname: "/search", params: { cat: "IA" } as any })
              }
              onPressItem={(id) =>
                router.push({ pathname: "/gig/[id]", params: { id } })
              }
            />

            <View style={styles.featured}>
              <Text style={styles.featuredTitle}>
                Explora trabajos increíbles, elegidos para ti.
              </Text>
              <Text style={styles.featuredDesc}>
                Diseñadores, devs y creadores listos para impulsar tu marca.
              </Text>
              <TouchableOpacity
                style={styles.featuredBtn}
                onPress={() => router.push("/categories")}
              >
                <Text style={styles.featuredBtnText}>Ver más</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
    marginTop: 24,
  },
  sectionTitle: { color: COLOR.text, fontSize: 18, fontWeight: "800" },

  headerBlur: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: HEADER_HORIZONTAL,
    paddingBottom: 12,
    zIndex: 10,
    backgroundColor:
      Platform.OS === "android" ? "rgba(11,15,23,0.6)" : "transparent",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(30,41,59,0.6)",
  },
  headerContent: {
    height: LOGO_ROW_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: { width: 90, height: 24, alignSelf: "flex-start" },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(18,24,38,0.7)",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: SEARCH_HEIGHT,
    marginTop: HEADER_GAP,
    borderWidth: 1,
    borderColor: "rgba(30,41,59,0.6)",
    gap: 6,
  },
  input: { flex: 1, color: COLOR.text, fontSize: 15 },

  link: { color: COLOR.accent, fontWeight: "600", fontSize: 13 },

  serviceCard: {
    backgroundColor: COLOR.card,
    borderRadius: 14,
    paddingVertical: 20,
    paddingHorizontal: 14,
    width: 140,
    marginRight: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(30,41,59,0.6)",
  },
  iconBox: {
    backgroundColor: COLOR.surface,
    borderRadius: 50,
    padding: 10,
    marginBottom: 10,
  },
  cardText: {
    color: COLOR.text,
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },

  featured: {
    backgroundColor: COLOR.card,
    borderRadius: 16,
    marginTop: 28,
    marginHorizontal: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(30,41,59,0.6)",
  },
  featuredTitle: { color: COLOR.text, fontSize: 18, fontWeight: "800", marginBottom: 8 },
  featuredDesc: { color: COLOR.dim, fontSize: 13, lineHeight: 18, marginBottom: 14 },
  featuredBtn: {
    backgroundColor: COLOR.primary,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  featuredBtnText: { color: "#001018", fontWeight: "800", fontSize: 14 },
});
