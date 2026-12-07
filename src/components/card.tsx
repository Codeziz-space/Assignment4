
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import theme from '../theme';

export default function Card() {
  return (
    <View style={styles.card}>
      <Text style={styles.text}>This is my profile card.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.backgroundColor,
    padding: theme.spacing,
    marginTop: theme.spacing,
  },

  text: {
    color: theme.textColor,
    fontSize: theme.fontSize,
  },
});
