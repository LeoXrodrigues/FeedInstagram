import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export function StoryItem({ name, avatar }) {
  return (
    <View style={styles.container}>
      <View style={styles.storyBorder}>
        <Image source={{ uri: avatar }} style={styles.avatar} />
      </View>

      <Text style={styles.name} numberOfLines={1}>
        {name}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginRight: 14,
    width: 70,
  },
  storyBorder: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2,
    borderColor: "#ff4d6d",
    justifyContent: "center",
    alignItems: "center",
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
  },
  name: {
    marginTop: 6,
    fontSize: 12,
    color: "#222",
  },
});
