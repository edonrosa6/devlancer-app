import { COLOR } from "@/constants/theme";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

/* ---------- Tipos & mocks ---------- */
export type Gig = {
  id: string;
  title: string;
  seller: string;
  rating: number;
  reviews: number;
  price: number;
  thumbnail: string;
  tag?: string;
};

/* ---------- Gig Card (con onPress) ---------- */
export const GigCard = ({ gig, onPress }: { gig: Gig; onPress?: () => void }) => {
  return (
    <TouchableOpacity activeOpacity={0.9} style={styles.card} onPress={onPress}>
      <Image source={{ uri: gig.thumbnail }} style={styles.thumb} />
      {gig.tag ? (
        <View style={styles.tag}>
          <Text style={styles.tagText}>{gig.tag}</Text>
        </View>
      ) : null}
      <View style={styles.cardBody}>
        <Text numberOfLines={2} style={styles.cardTitle}>{gig.title}</Text>
        <Text style={styles.cardSeller}>by {gig.seller}</Text>
        <View style={styles.row}>
          <Text style={styles.rating}>★ {gig.rating.toFixed(1)}</Text>
          <Text style={styles.reviews}>({gig.reviews})</Text>
        </View>
        <View style={styles.rowBetween}>
          <Text style={styles.fromText}>Desde</Text>
          <Text style={styles.priceText}>US${gig.price}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLOR.bg },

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
  iconBox: { backgroundColor: COLOR.surface, borderRadius: 50, padding: 10, marginBottom: 10 },
  cardText: { color: COLOR.text, fontSize: 14, fontWeight: "600", textAlign: "center" },

  card: { width: 240, backgroundColor: COLOR.card, borderRadius: 14, overflow: "hidden", borderWidth: 1, borderColor: "rgba(30,41,59,0.6)" },
  thumb: { width: "100%", height: 130 },
  tag: { position: "absolute", top: 10, left: 10, backgroundColor: "#0F172A", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, borderWidth: 1, borderColor: "rgba(30,41,59,0.6)" },
  tagText: { color: COLOR.text, fontSize: 11, fontWeight: "700" },
  cardBody: { padding: 12, gap: 6 },
  cardTitle: { fontSize: 14, fontWeight: "700", color: COLOR.text },
  cardSeller: { fontSize: 12, color: COLOR.dim },
  row: { flexDirection: "row", alignItems: "center", gap: 6 },
  rating: { fontSize: 12, fontWeight: "800", color: COLOR.text },
  reviews: { fontSize: 12, color: COLOR.dim },
  rowBetween: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  fromText: { fontSize: 12, color: COLOR.dim },
  priceText: { fontSize: 16, fontWeight: "800", color: COLOR.text },

  featured: { backgroundColor: COLOR.card, borderRadius: 16, marginTop: 28, marginHorizontal: 16, padding: 20, borderWidth: 1, borderColor: "rgba(30,41,59,0.6)" },
  featuredTitle: { color: COLOR.text, fontSize: 18, fontWeight: "800", marginBottom: 8 },
  featuredDesc: { color: COLOR.dim, fontSize: 13, lineHeight: 18, marginBottom: 14 },
  featuredBtn: { backgroundColor: COLOR.primary, paddingVertical: 10, borderRadius: 10, alignItems: "center" },
  featuredBtnText: { color: "#001018", fontWeight: "800", fontSize: 14 },
});
