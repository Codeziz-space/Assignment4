import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts } from '../theme';

const tabs = [
  { key: 'home', label: 'Home', icon: 'view-dashboard-variant-outline', activeIcon: 'view-dashboard-variant' },
  { key: 'energy', label: 'Energy', feather: 'zap' },
  { key: 'invest', label: 'Invest', icon: 'pine-tree-variant-outline', activeIcon: 'pine-tree-variant' },
  { key: 'feed', label: 'Feed', icon: 'newspaper-variant-outline', activeIcon: 'newspaper-variant' },
];

export default function TabBar({ activeTab, onTabPress }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom + 4 }]}>
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab;

        return (
          <Pressable key={tab.key} style={styles.tab} onPress={() => onTabPress(tab.key)}>
            {isActive && <View style={styles.activeLine} />}

            {tab.feather ? (
              <Feather name={tab.feather} size={22} color={colors.text} />
            ) : (
              <MaterialCommunityIcons
                name={isActive ? tab.activeIcon : tab.icon}
                size={24}
                color={colors.text}
              />
            )}
            <Text style={styles.label}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    paddingTop: 10,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  activeLine: {
    position: 'absolute',
    top: -10,
    width: 24,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.text,
  },
  label: {
    color: colors.text,
    fontFamily: fonts.regular,
    fontSize: 12,
  },
});
