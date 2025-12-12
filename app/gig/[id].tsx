import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Image,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

/* ---------- Tema ---------- */
const COLOR = {
  bg: "#0B0F17",
  card: "#121826",
  surface: "#0F1422",
  text: "#E6EDF7",
  dim: "#A7B1C2",
  border: "rgba(30,41,59,0.6)",
  primary: "#22D3EE",
  accent: "#10B981",
  danger: "#EF4444",
};

/* ---------- Dummy data ---------- */
const DUMMY = {
  media:
    "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
  seller: {
    name: "Edson Rosales",
    avatar:
      "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=400&auto=format&fit=crop",
    badges: [
      { text: "Top Rated", tone: "primary" as const },
      { text: "Vendedor Verificado", tone: "accent" as const },
    ],
  },
  title: "Create a professional wordpress medical website",
  subtitle:
    "Increase your website traffic within 3 months, or we work for FREE!*",
  note:
    "*If not, we'll carry out $10,000 in SEO work to make it happen.",
  packages: [
    {
      key: "basic",
      name: "Basic",
      price: 3020,
      features: ["3 Pages", "Basic package features", "Automatic backups", "1 year of free hosting"],
      days: 21,
    },
    {
      key: "standard",
      name: "Standard",
      price: 1445,
      features: ["5–7 Pages", "UI kit + responsive", "SEO setup", "Performance score 90+"],
      days: 14,
    },
    {
      key: "premium",
      name: "Premium",
      price: 1195,
      features: ["10+ Pages", "Animations", "Blog + CMS", "Priority support"],
      days: 10,
    },
  ],
};

export default function GigDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [active, setActive] = useState<"basic" | "standard" | "premium">(
    "standard"
  );

  const pkg = useMemo(
    () => DUMMY.packages.find((p) => p.key === active)!,
    [active]
  );

  return (
    <ScrollView style={{ flex: 1, backgroundColor: COLOR.bg }}>
      <View>
        <StatusBar barStyle="light-content" />

        {/* ===== Media Header ===== */}
        <View>
          <Image source={{ uri: DUMMY.media }} style={styles.media} />
          {/* Top overlay con blur + back/fav */}
          <View
            style={[
              styles.headerOverlay,
              { paddingTop: (Platform.OS === "android" ? StatusBar.currentHeight || 0 : 44) + 6 },
            ]}
          >
            <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
              <Ionicons name="chevron-back" size={22} color={COLOR.text} />
            </TouchableOpacity>

            <View style={{ flexDirection: "row", gap: 10 }}>
              <TouchableOpacity style={styles.iconBtn} onPress={() => {}}>
                <Ionicons name="heart-outline" size={20} color={COLOR.text} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconBtn} onPress={() => {}}>
                <Ionicons name="share-outline" size={20} color={COLOR.text} />
              </TouchableOpacity>
            </View>
          </View>

          {/* contador de imágenes (fake) */}
          <View style={styles.counterPill}>
            <Text style={styles.counterText}>1 de 15</Text>
          </View>
        </View>

          {/* ===== Seller card ===== */}
          <View style={styles.sellerRow}>
            <Image source={{ uri: DUMMY.seller.avatar }} style={styles.avatar} />
            <View style={{ flex: 1 }}>
              <Text style={styles.sellerName}>{DUMMY.seller.name}</Text>
              <View style={styles.badgesRow}>
                {DUMMY.seller.badges.map((b, i) => (
                  <View
                    key={i}
                    style={[
                      styles.badge,
                      {
                        backgroundColor:
                          b.tone === "primary"
                            ? "rgba(34,211,238,0.12)"
                            : "rgba(16,185,129,0.14)",
                        borderColor:
                          b.tone === "primary" ? COLOR.primary : COLOR.accent,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.badgeText,
                        { color: b.tone === "primary" ? COLOR.primary : COLOR.accent },
                      ]}
                    >
                      {b.text}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            <Ionicons name="chevron-up" size={20} color={COLOR.dim} />
          </View>

          {/* ===== Title & subtitle ===== */}
          <View style={styles.block}>
            <Text style={styles.title}>{DUMMY.title}</Text>
            <Text style={styles.subtitle}>{DUMMY.subtitle}</Text>
            <Text style={styles.note}>
              {DUMMY.note} <Text style={{ color: COLOR.accent }}>Más</Text>
            </Text>
          </View>

          {/* ===== Package Tabs ===== */}
          <View style={styles.packagesWrap}>
            <View style={styles.tabs}>
              {DUMMY.packages.map((p) => {
                const isActive = p.key === active;
                return (
                  <TouchableOpacity
                    key={p.key}
                    style={styles.tab}
                    onPress={() => setActive(p.key as any)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.tabText,
                        { color: isActive ? COLOR.text : COLOR.dim },
                      ]}
                    >
                      {p.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            {/* Indicador */}
            <View style={styles.tabTrack}>
              <View
                style={[
                  styles.tabThumb,
                  {
                    left:
                      active === "basic"
                        ? "0%"
                        : active === "standard"
                        ? "33.33%"
                        : "66.66%",
                  },
                ]}
              />
            </View>

            {/* Precios alineados */}
            <View style={styles.pricesRow}>
              {DUMMY.packages.map((p) => (
                <Text
                  key={p.key}
                  style={[
                    styles.price,
                    {
                      color:
                        p.key === active
                          ? COLOR.accent
                          : "rgba(230,237,247,0.45)",
                    },
                  ]}
                >
                  US${p.price.toLocaleString()}
                </Text>
              ))}
            </View>
          </View>

          {/* ===== Features del paquete activo ===== */}
          <View style={styles.block}>
            {pkg.features.map((f, i) => (
              <View key={i} style={styles.featureRow}>
                <Ionicons
                  name={
                    i === 0
                      ? "rocket-outline"
                      : i === 1
                      ? "document-text-outline"
                      : i === 2
                      ? "cloud-outline"
                      : "globe-outline"
                  }
                  size={18}
                  color={COLOR.text}
                  style={{ marginRight: 10 }}
                />
                <Text style={styles.featureText}>{f}</Text>
              </View>
            ))}

            {/* Días de entrega */}
            <View style={styles.deliveryRow}>
              <Text style={styles.deliveryLabel}>Días de entrega</Text>
              <View style={styles.deliveryPill}>
                <Text style={styles.deliveryText}>{pkg.days} Días</Text>
              </View>
            </View>
          </View>


        {/* ===== Botón flotante de Chat ===== */}
        <TouchableOpacity style={styles.chatBtn} activeOpacity={0.9}>
          <View style={styles.chatLeft}>
            <Image source={{ uri: DUMMY.seller.avatar }} style={styles.chatAvatar} />
            <Text style={styles.chatText}>Chat</Text>
          </View>
          <Ionicons name="chatbubble-ellipses-outline" size={18} color={COLOR.text} />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

/* ---------- Estilos ---------- */
const styles = StyleSheet.create({
  media: { width: "100%", height: 250 },
  headerOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 12,
    paddingBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLOR.border,
    backgroundColor: "rgba(0,0,0,0.35)",
    alignItems: "center",
    justifyContent: "center",
  },
  counterPill: {
    position: "absolute",
    right: 10,
    bottom: 10,
    backgroundColor: "rgba(0,0,0,0.55)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLOR.border,
  },
  counterText: { color: COLOR.text, fontSize: 12, fontWeight: "700" },

  sellerRow: {
    backgroundColor: COLOR.card,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLOR.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: { width: 42, height: 42, borderRadius: 21 },
  sellerName: { color: COLOR.text, fontSize: 16, fontWeight: "800" },
  badgesRow: { flexDirection: "row", gap: 8, marginTop: 6, flexWrap: "wrap" },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  badgeText: { fontSize: 12, fontWeight: "700" },

  block: { paddingHorizontal: 16, paddingVertical: 16, gap: 10 },
  title: { color: COLOR.text, fontSize: 26, fontWeight: "900", lineHeight: 32 },
  subtitle: { color: COLOR.text, opacity: 0.9, fontSize: 16, lineHeight: 22 },
  note: { color: COLOR.dim, fontSize: 14, lineHeight: 20 },
  translateBtn: {
    marginTop: 6,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: COLOR.surface,
    borderWidth: 1,
    borderColor: COLOR.border,
  },
  translateText: { color: COLOR.text, fontSize: 13, fontWeight: "600" },

  packagesWrap: {
    backgroundColor: COLOR.card,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLOR.border,
  },
  tabs: { flexDirection: "row" },
  tab: { flex: 1, alignItems: "center", paddingVertical: 8 },
  tabText: { fontSize: 13, fontWeight: "800", letterSpacing: 0.2 },
  tabTrack: {
    height: 3,
    marginTop: 8,
    backgroundColor: "rgba(255,255,255,0.08)",
    marginHorizontal: 16,
    borderRadius: 999,
    position: "relative",
  },
  tabThumb: {
    position: "absolute",
    top: 0,
    width: "33.33%",
    height: "100%",
    backgroundColor: COLOR.primary,
    borderRadius: 999,
  },
  pricesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    paddingHorizontal: 16,
  },
  price: { fontWeight: "900", fontSize: 18 },

  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLOR.border,
  },
  featureText: { color: COLOR.text, fontSize: 14, flex: 1 },

  deliveryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 14,
  },
  deliveryLabel: { color: COLOR.dim, fontSize: 14 },
  deliveryPill: {
    backgroundColor: COLOR.surface,
    borderColor: COLOR.border,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  deliveryText: { color: COLOR.text, fontWeight: "700" },

  chatBtn: {
    position: "absolute",
    right: 16,
    bottom: 24,
    backgroundColor: COLOR.card,
    borderWidth: 1,
    borderColor: COLOR.border,
    borderRadius: 999,
    paddingHorizontal: 16,
    height: 48,
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  chatLeft: { flexDirection: "row", alignItems: "center", gap: 8 },
  chatAvatar: { width: 22, height: 22, borderRadius: 11 },
  chatText: { color: COLOR.text, fontWeight: "800" },
});
