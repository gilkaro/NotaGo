import { Image } from 'expo-image';
import * as Linking from 'expo-linking';
import { SymbolView } from 'expo-symbols';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Collapsible } from '@/components/ui/collapsible';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

async function openExternalLink(url: string) {
  try {
    await Linking.openURL(url);
  } catch (error) {
    console.error(`Unable to open external URL: ${url}`, error);
  }
}

export default function ExploreScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const theme = useTheme();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}>
      <View style={styles.container}>
        <View style={styles.titleContainer}>
          <Text style={[styles.title, { color: theme.text }]}>Explore</Text>
          <Text style={[styles.centerText, { color: theme.textSecondary }]}>
            This starter app includes example{'\n'}code to help you get started.
          </Text>

          <Pressable
            accessibilityRole="link"
            onPress={() => openExternalLink('https://docs.expo.dev')}
            style={({ pressed }) => [styles.linkButton, pressed && styles.pressed]}>
            <Text style={[styles.linkText, { color: theme.text }]}>Expo documentation</Text>
            <SymbolView
              tintColor={theme.text}
              name={{ ios: 'arrow.up.right.square', android: 'link', web: 'link' }}
              size={12}
            />
          </Pressable>
        </View>

        <View style={styles.sectionsWrapper}>
          <Collapsible title="File-based routing">
            <Text style={[styles.bodyText, { color: theme.text }]}>
              This app has two screens: src/app/index.tsx and src/app/explore.tsx.
            </Text>
            <Text style={[styles.bodyText, { color: theme.text }]}>
              The layout in src/app/_layout.tsx configures the app navigation.
            </Text>
            <Pressable
              accessibilityRole="link"
              onPress={() => openExternalLink('https://docs.expo.dev/router/introduction')}>
              <Text style={[styles.linkText, { color: theme.text }]}>Learn more</Text>
            </Pressable>
          </Collapsible>

          <Collapsible title="Android, iOS, and web support">
            <Text style={[styles.bodyText, { color: theme.text }]}>
              This app supports Android, iOS, and web. Press “w” in the development server
              terminal to open the web version.
            </Text>
            <Image
              source={require('@/assets/images/tutorial-web.png')}
              style={styles.imageTutorial}
            />
          </Collapsible>

          <Collapsible title="Images">
            <Text style={[styles.bodyText, { color: theme.text }]}>
              For static images, use the @2x and @3x suffixes to provide assets for different
              screen densities.
            </Text>
            <Image source={require('@/assets/images/react-logo.png')} style={styles.imageReact} />
            <Pressable
              accessibilityRole="link"
              onPress={() => openExternalLink('https://reactnative.dev/docs/images')}>
              <Text style={[styles.linkText, { color: theme.text }]}>Learn more</Text>
            </Pressable>
          </Collapsible>

          <Collapsible title="Light and dark mode">
            <Text style={[styles.bodyText, { color: theme.text }]}>
              The useColorScheme() hook lets you adapt your interface to the user&apos;s current
              color scheme.
            </Text>
            <Pressable
              accessibilityRole="link"
              onPress={() =>
                openExternalLink('https://docs.expo.dev/develop/user-interface/color-themes/')
              }>
              <Text style={[styles.linkText, { color: theme.text }]}>Learn more</Text>
            </Pressable>
          </Collapsible>

          <Collapsible title="Animations">
            <Text style={[styles.bodyText, { color: theme.text }]}>
              The collapsible sections use react-native-reanimated to animate when opened.
            </Text>
          </Collapsible>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    maxWidth: MaxContentWidth,
    flexGrow: 1,
  },
  titleContainer: {
    gap: Spacing.three,
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.six,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  centerText: {
    textAlign: 'center',
  },
  bodyText: {
    marginBottom: Spacing.two,
  },
  pressed: {
    opacity: 0.7,
  },
  linkButton: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.five,
    justifyContent: 'center',
    gap: Spacing.one,
    alignItems: 'center',
  },
  linkText: {
    textDecorationLine: 'underline',
  },
  sectionsWrapper: {
    gap: Spacing.five,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
  },
  imageTutorial: {
    width: '100%',
    aspectRatio: 296 / 171,
    borderRadius: Spacing.three,
    marginTop: Spacing.two,
  },
  imageReact: {
    width: 100,
    height: 100,
    alignSelf: 'center',
  },
});
