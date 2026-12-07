
import React from 'react';
import { View, StyleSheet } from 'react-native';

import Header from '../components/header';
import Card from '../components/card';
import Button from '../components/button';

export default function Index2() {
  return (
    <View style={styles.container}>
      <Header />
      <Card />
      <Button />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
});

            