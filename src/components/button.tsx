
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import theme from '../theme';

export default function Button() {
  return (
    <View style={styles.button}>
      <Text style={styles.text}>Click Me</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.primaryColor,
    padding: theme.spacing,
    marginTop: theme.spacing,
  },

  text: {
    color: theme.backgroundColor,
    fontSize: theme.fontSize,
  },
});
