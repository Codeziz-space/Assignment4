import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';

export default function StockCard({ item, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={item.image} style={styles.image} />

      <View style={styles.nameRow}>
        <Text style={styles.name}>{item.name}</Text>
        <View style={styles.badge}>
          <MaterialCommunityIcons name="chevron-double-up" size={10} color={colors.green} />
          <Text style={styles.badgeText}>{item.change}</Text>
        </View>
      </View>

      <Text style={styles.returns}>
        <Text style={styles.returnsBold}>{item.returns}</Text> returns in {item.period}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 166,
    padding: 8,
    paddingBottom: 14,
    backgroundColor: colors.card,
    borderRadius: 16,
  },
  image: {
    width: '100%',
    height: 120,
    borderRadius: 10,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  name: {
    color: colors.text,
    fontFamily: fonts.medium,
    fontSize: 15,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    backgroundColor: colors.badge,
    borderRadius: 8,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  badgeText: {
    color: colors.green,
    fontFamily: fonts.light,
    fontSize: 10,
  },
  returns: {
    marginTop: 6,
    color: colors.text,
    fontFamily: fonts.light,
    fontSize: 11,
  },
  returnsBold: {
    fontFamily: fonts.semiBold,
  },
});
