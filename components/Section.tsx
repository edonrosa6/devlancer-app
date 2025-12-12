import { COLOR } from "@/constants/theme";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Gig, GigCard } from "./GigCard";


export const Section = ({
  title,
  subtitle,
  data,
  onPressSeeAll,
  onPressItem,
}: {
  title: string;
  subtitle?: string;
  data: Gig[];
  onPressSeeAll?: () => void;
  onPressItem?: (id: string) => void;
}) => {
  return (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <TouchableOpacity activeOpacity={0.7} onPress={onPressSeeAll}>
          <Text style={styles.link}>Mostrar todo</Text>
        </TouchableOpacity>
      </View>
      {subtitle ? <Text style={styles.sectionSubtitle}>{subtitle}</Text> : null}

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={data}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ gap: 14, paddingHorizontal: 16 }}
        renderItem={({ item }) => (
          <GigCard gig={item} onPress={() => onPressItem?.(item.id)} />
        )}
      />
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
    sectionSubtitle: { fontSize: 12, color: COLOR.dim, paddingHorizontal: 16, marginBottom: 8 },
    link: { color: COLOR.accent, fontWeight: "600", fontSize: 13 },
});