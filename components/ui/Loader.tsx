import React from "react";
import { Animated, StyleSheet, View } from "react-native";

const COLOR = {
  bg: "#121826",
  shimmer: "#1E293B",
  light: "#243045",
};

export function GigSkeletonRow({ count = 3 }: { count?: number }) {
  return (
    <View style={{ paddingHorizontal: 16, marginTop: 12 }}>
      <View style={{ flexDirection: "row", gap: 14 }}>
        {Array.from({ length: count }).map((_, i) => (
          <GigSkeletonCard key={i} />
        ))}
      </View>
    </View>
  );
}

export function GigSkeletonCard() {
  const shimmer = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, { toValue: 1, duration: 1200, useNativeDriver: false }),
        Animated.timing(shimmer, { toValue: 0, duration: 1200, useNativeDriver: false }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);

  const bgInterpolate = shimmer.interpolate({
    inputRange: [0, 1],
    outputRange: [COLOR.shimmer, COLOR.light],
  });

  return (
    <Animated.View style={[styles.card, { backgroundColor: bgInterpolate }]}>
      <View style={styles.thumb} />
      <View style={styles.body}>
        <View style={styles.lineShort} />
        <View style={styles.lineLong} />
        <View style={styles.linePrice} />
      </View>
    </Animated.View>
  );
}

export function ServiceSkeletonRow({ count = 4 }: { count?: number }) {
  return (
    <View style={{ flexDirection: "row", paddingHorizontal: 16, gap: 12 }}>
      {Array.from({ length: count }).map((_, i) => (
        <Animated.View key={i} style={[styles.serviceCard]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 240,
    borderRadius: 14,
    overflow: "hidden",
  },
  thumb: {
    height: 120,
    backgroundColor: COLOR.shimmer,
  },
  body: {
    padding: 12,
  },
  lineShort: {
    width: "60%",
    height: 12,
    borderRadius: 6,
    backgroundColor: COLOR.shimmer,
    marginBottom: 6,
  },
  lineLong: {
    width: "80%",
    height: 10,
    borderRadius: 5,
    backgroundColor: COLOR.shimmer,
    marginBottom: 10,
  },
  linePrice: {
    width: "30%",
    height: 12,
    borderRadius: 6,
    backgroundColor: COLOR.shimmer,
  },
  serviceCard: {
    flex: 1,
    height: 100,
    borderRadius: 14,
    backgroundColor: COLOR.shimmer,
  },
});
