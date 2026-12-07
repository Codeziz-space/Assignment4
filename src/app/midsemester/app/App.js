import {
  Outfit_300Light,
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_600SemiBold,
  useFonts,
} from '@expo-google-fonts/outfit';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import TabBar from './components/TabBar';
import HomeScreen from './screens/InvestScreen';
import StoryScreen from './screens/FeedScreen';
import { colors } from './theme';

export default function App() {
  const [fontsLoaded] = useFonts({
    Outfit_300Light,
    Outfit_400Regular,
    Outfit_500Medium,
    Outfit_600SemiBold,
  });

  const [screen, setScreen] = useState('home');

  if (!fontsLoaded) {
    return <View style={styles.app} />;
  }

  const activeTab = screen === 'home' ? 'invest' : 'feed';

  function handleTabPress(tabKey) {
    if (tabKey === 'feed') setScreen('story');
    if (tabKey === 'invest' || tabKey === 'home') setScreen('home');
  }

  return (
    <SafeAreaProvider>
      <View style={styles.app}>
        {screen === 'home' ? (
          <HomeScreen onOpenStory={() => setScreen('story')} />
        ) : (
          <StoryScreen onBack={() => setScreen('home')} />
        )}

        <TabBar activeTab={activeTab} onTabPress={handleTabPress} />

        <StatusBar style="light" />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
