import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import SectionHeader from '../components/SectionHeader';
import StockCard from '../components/StockCard';
import { activeInvestments, stocks } from '../data';
import { colors, fonts } from '../theme';

export default function HomeScreen({ onOpenStory }) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ paddingTop: insets.top, paddingBottom: 24 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.topBar}>
        <MaterialCommunityIcons name="alert-decagram-outline" size={24} color={colors.text} />
      </View>

      <View style={styles.totalCard}>
        <View style={styles.increasePill}>
          <MaterialCommunityIcons name="chevron-double-up" size={12} color={colors.green} />
          <Text style={styles.increaseText}>5.041% aggregated increase</Text>
        </View>
        <Text style={styles.totalLabel}>Total investment</Text>
        <Text style={styles.totalAmount}>$4,251.56</Text>

        <Image source={require('../../assets/images/money-plant.png')} style={styles.moneyPlant} />
      </View>

      <View style={styles.mapBox}>
        <Image source={require('../../assets/images/map.jpg')} style={styles.map} />
      </View>

      <SectionHeader title="Available Stocks" onSeeAll={onOpenStory} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.cardRow}
      >
        {stocks.map((item) => (
          <StockCard key={item.id} item={item} onPress={onOpenStory} />
        ))}
      </ScrollView>

      <SectionHeader title="Active investments" onSeeAll={onOpenStory} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.cardRow}
      >
        {activeInvestments.map((item) => (
          <StockCard key={item.id} item={item} onPress={onOpenStory} />
        ))}
      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topBar: {
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  totalCard: {
    marginHorizontal: 16,
    height: 84,
    padding: 8,
    paddingLeft: 8,
    backgroundColor: colors.totalCard,
    borderRadius: 16,
    overflow: 'hidden',
  },
  increasePill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 999,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  increaseText: {
    color: colors.green,
    fontFamily: fonts.light,
    fontSize: 10,
  },
  totalLabel: {
    marginTop: 8,
    marginLeft: 6,
    color: colors.text,
    fontFamily: fonts.light,
    fontSize: 12,
  },
  totalAmount: {
    marginTop: 2,
    marginLeft: 6,
    color: colors.text,
    fontFamily: fonts.semiBold,
    fontSize: 16,
  },
  moneyPlant: {
    position: 'absolute',
    right: 26,
    bottom: 0,
    width: 95,
    height: 81,
  },
  mapBox: {
    marginHorizontal: 16,
    marginTop: 16,
  },
  map: {
    width: '100%',
    height: 158,
    borderRadius: 16,
  },
  cardRow: {
    paddingHorizontal: 14,
    gap: 8,
  },
});
