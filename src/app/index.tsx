//MY UI FPS and JS Fps were around 58 to 62 fps while not scrolling but at times my js fps dropped to about 30 fps while scrolling the scrollview with 1000 items. The flatlist was able to maintain a js fps of around 60 fps while scrolling. This is because the flatlist only renders the items that are currently visible on the screen, while the scrollview renders all 1000 items at once, which can cause performance issues.
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  StyleSheet,
} from 'react-native';

const data = Array.from({ length: 1000 }, (_, i) => ({
  id: i.toString(),
  name: `Item ${i + 1}`,
}));

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>ScrollView (1000 Items)</Text>

      <ScrollView style={styles.list}>
        {data.map((item) => (
          <Text key={item.id} style={styles.item}>
            {item.name}
          </Text>
        ))}
      </ScrollView>

      <Text style={styles.heading}>FlatList (1000 Items)</Text>

      <FlatList
        data={data}
        renderItem={({ item }) => (
          <Text style={styles.item}>{item.name}</Text>
        )}
        keyExtractor={(item) => item.id}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 13,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 15,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  list: {
    height: 240,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#a19b9b',
  },
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
});
