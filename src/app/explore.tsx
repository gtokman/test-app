import { Image } from "expo-image";
import React from "react";
import { FlatList, Platform, ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { FlashList } from "@shopify/flash-list";

import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Galeria } from "@nandorojo/galeria";

const images = [
  {
    thumbUrl: "https://picsum.photos/id/1011/200/200",
    fullUrl: "https://picsum.photos/id/1011/800/800",
  },
  {
    thumbUrl: "https://picsum.photos/id/1025/200/200",
    fullUrl: "https://picsum.photos/id/1025/800/800",
  },
  {
    thumbUrl: "https://picsum.photos/id/1035/200/200",
    fullUrl: "https://picsum.photos/id/1035/800/800",
  },
];

function Repro() {
  return (
    <Galeria urls={images.map((item) => item.fullUrl)}>
      <FlashList
        data={images}
        numColumns={3}
        keyExtractor={(item) => item.fullUrl}
        renderItem={({ item, index }) => (
          <Galeria.Image index={index}>
            <Image
              source={item.thumbUrl}
              contentFit="cover"
              style={{ width: 120, height: 120 }}
            />
          </Galeria.Image>
        )}
      />
    </Galeria>
  );
}

export default function TabTwoScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();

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

  return <Repro />;
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  container: {
    maxWidth: MaxContentWidth,
    flexGrow: 1,
  },
  titleContainer: {
    gap: Spacing.three,
    alignItems: "center",
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.six,
  },
  centerText: {
    textAlign: "center",
  },
  pressed: {
    opacity: 0.7,
  },
  linkButton: {
    flexDirection: "row",
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.five,
    justifyContent: "center",
    gap: Spacing.one,
    alignItems: "center",
  },
  sectionsWrapper: {
    gap: Spacing.five,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
  },
  collapsibleContent: {
    alignItems: "center",
  },
  imageTutorial: {
    width: "100%",
    aspectRatio: 296 / 171,
    borderRadius: Spacing.three,
    marginTop: Spacing.two,
  },
  imageReact: {
    width: 100,
    height: 100,
    alignSelf: "center",
  },
});
