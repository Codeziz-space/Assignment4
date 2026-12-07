import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts } from '../theme';

export default function StoryScreen({ onBack }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.photo}>
        <Image
          source={require('../../assets/images/story-power-plant.jpg')}
          style={styles.photoImage}
          resizeMode="cover"
        />

        <Pressable style={styles.backButton} onPress={onBack}>
          <Ionicons name="chevron-back" size={22} color={colors.text} />
        </Pressable>

        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>

        <Text style={styles.headline}>Creating energy hurricanes in the environment.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  photo: {
    flex: 1,
    justifyContent: 'flex-end',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  photoImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  backButton: {
    position: 'absolute',
    top: 23,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 236, 200, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressTrack: {
    position: 'absolute',
    top: 133,
    bottom: 48,
    right: 17,
    width: 2,
    borderRadius: 1,
    backgroundColor: 'rgba(252, 243, 235, 0.35)',
  },
  progressFill: {
    width: 3,
    marginLeft: -0.5,
    height: 38,
    borderRadius: 2,
    backgroundColor: colors.text,
  },
  headline: {
    marginLeft: 16,
    marginBottom: 28,
    width: 270,
    color: colors.text,
    fontFamily: fonts.semiBold,
    fontSize: 38,
    lineHeight: 48,
  },
});
