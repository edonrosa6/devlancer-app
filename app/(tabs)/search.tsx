import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([] as any[]);

  const mockResults = [
    {
      id: "1",
      name: "Diseñador UX/UI",
      user: "Laura Design",
      price: "$1200 MXN",
      image: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
    },
    {
      id: "2",
      name: "Desarrollo de App Móvil",
      user: "Carlos Dev",
      price: "$3500 MXN",
      image: "https://cdn-icons-png.flaticon.com/512/1995/1995515.png",
    },
    {
      id: "3",
      name: "Gestión de Redes Sociales",
      user: "María Marketing",
      price: "$900 MXN",
      image: "https://cdn-icons-png.flaticon.com/512/921/921347.png",
    },
  ];

  const handleSearch = () => {
    const filtered = mockResults.filter((item) =>
      item.name.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="search" size={24} color="#E6EDF7" />
        <Text style={styles.headerText}>Buscar Servicios</Text>
      </View>

      {/* Search bar */}
      <View style={styles.searchBar}>
        <TextInput
          style={styles.input}
          placeholder="¿Qué estás buscando?"
          placeholderTextColor="#7B8493"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
        />
        <TouchableOpacity onPress={handleSearch}>
          <Ionicons name="arrow-forward-circle" size={28} color="#00AEEF" />
        </TouchableOpacity>
      </View>

      {/* Results */}
      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingVertical: 10 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.cardImage} />
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.name}</Text>
              <Text style={styles.user}>{item.user}</Text>
              <Text style={styles.price}>{item.price}</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          query !== "" && results.length === 0 ? (
            <Text style={styles.noResults}>No se encontraron resultados 😕</Text>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0F17",
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  headerText: {
    color: "#E6EDF7",
    fontSize: 20,
    fontWeight: "600",
    marginLeft: 10,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#161C26",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 15,
  },
  input: {
    flex: 1,
    color: "#E6EDF7",
    fontSize: 16,
    marginRight: 10,
  },
  card: {
    backgroundColor: "#161C26",
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  cardImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  title: {
    color: "#E6EDF7",
    fontSize: 16,
    fontWeight: "600",
  },
  user: {
    color: "#7B8493",
    fontSize: 14,
    marginTop: 2,
  },
  price: {
    color: "#00AEEF",
    fontWeight: "bold",
    marginTop: 4,
  },
  noResults: {
    color: "#7B8493",
    textAlign: "center",
    marginTop: 30,
  },
});
