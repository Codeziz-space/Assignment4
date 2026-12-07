
import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';

export default function Card() {
  return (
    <View style={styles.card}>
      <Text>My React Native Card</Text>
      <Text>This card has platform-specific shadows.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,

    ...Platform.select({
      ios: {
        shadowColor: '#494848',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
      },

      android: {
        elevation: 6,
      },
    }),
  },
});
