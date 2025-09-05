import { View, Text, FlatList, StyleSheet } from "react-native";

const data = [
  { id: "1", title: "Apples" },
  { id: "2", title: "Bananas" },
  { id: "3", title: "Oranges" },
  { id: "4", title: "Mangoes" },
  { id: "5", title: "Grapes" },
];

export default function FlatListDemo() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🍎 Fruit List</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.text}>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  item: { padding: 15, backgroundColor: "#f0f0f0", marginBottom: 10, borderRadius: 8 },
  text: { fontSize: 18 },
});
