import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export function PostItem({
  profileName,
  profileAvatar,
  postImage,
  likes,
  description,
  comments,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.profileInfo}>
          <Image source={{ uri: profileAvatar }} style={styles.avatar} />
          <Text style={styles.profileName}>{profileName}</Text>
        </View>

        <TouchableOpacity>
          <Text style={styles.more}>•••</Text>
        </TouchableOpacity>
      </View>

      <Image source={{ uri: postImage }} style={styles.postImage} />

      <View style={styles.actionsRow}>
        <View style={styles.leftActions}>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.icon}>♡</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.icon}>💬</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.icon}>➤</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity>
          <Text style={styles.icon}>🔖</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoArea}>
        <Text style={styles.likesText}>{likes} curtidas</Text>

        <Text style={styles.descriptionText}>
          <Text style={styles.profileName}>{profileName} </Text>
          {description}
        </Text>

        <TouchableOpacity>
          <Text style={styles.commentsText}>
            Ver todos os {comments} comentários
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    marginBottom: 18,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  profileInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    marginRight: 10,
  },
  profileName: {
    fontWeight: "600",
    fontSize: 14,
    color: "#111",
  },
  more: {
    fontSize: 18,
    color: "#111",
  },
  postImage: {
    width: "100%",
    height: 350,
    backgroundColor: "#ddd",
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingTop: 10,
  },
  leftActions: {
    flexDirection: "row",
  },
  iconButton: {
    marginRight: 14,
  },
  icon: {
    fontSize: 22,
  },
  infoArea: {
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 12,
  },
  likesText: {
    fontWeight: "600",
    marginBottom: 6,
    color: "#111",
  },
  descriptionText: {
    color: "#111",
    marginBottom: 6,
  },
  commentsText: {
    color: "#777",
  },
});
