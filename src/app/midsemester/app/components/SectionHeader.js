import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';

export default function SectionHeader({ title, onSeeAll }) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>

      <Pressable style={styles.seeAll} onPress={onSeeAll}>
        <Text style={styles.seeAllText}>See all</Text>
        <Ionicons name="chevron-forward" size={14} color={colors.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 12,
  },
  title: {
    color: colors.text,
    fontFamily: fonts.regular,
    fontSize: 15,
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.pill,
    borderRadius: 999,
    paddingVertical: 4,
    paddingLeft: 10,
    paddingRight: 8,
  },
  seeAllText: {
    color: colors.text,
    fontFamily: fonts.regular,
    fontSize: 12,
  },
});
