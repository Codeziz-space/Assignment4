
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import theme from '../theme';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.text}>Welcome to My App</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: theme.primaryColor,
    padding: theme.spacing,
  },

  text: {
    color: theme.backgroundColor,
    fontSize: theme.fontSize,
  },
});
