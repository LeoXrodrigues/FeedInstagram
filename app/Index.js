import React from "react";
import { FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PostItem } from "../components/PostItem";
import { StoriesList } from "../components/StoriesList";

const stories = [
  {
    id: "1",
    name: "ana",
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    id: "2",
    name: "joao",
    avatar: "https://i.pravatar.cc/150?img=2",
  },
  {
    id: "3",
    name: "maria",
    avatar: "https://i.pravatar.cc/150?img=3",
  },
  {
    id: "4",
    name: "leo",
    avatar: "https://i.pravatar.cc/150?img=4",
  },
];

const posts = [
  {
    id: "1",
    profileName: "ana",
    profileAvatar: "https://i.pravatar.cc/150?img=1",
    postImage: "https://picsum.photos/500/500?random=1",
    likes: 128,
    description: "Curtindo o dia ✨",
    comments: 14,
  },
  {
    id: "2",
    profileName: "joao",
    profileAvatar: "https://i.pravatar.cc/150?img=2",
    postImage: "https://picsum.photos/500/500?random=2",
    likes: 95,
    description: "Mais um post no feed",
    comments: 8,
  },
  {
    id: "3",
    profileName: "maria",
    profileAvatar: "https://i.pravatar.cc/150?img=3",
    postImage: "https://picsum.photos/500/500?random=3",
    likes: 302,
    description: "Foto bonita aqui",
    comments: 27,
  },
];

export default function FeedScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<StoriesList stories={stories} />}
        renderItem={({ item }) => (
          <PostItem
            profileName={item.profileName}
            profileAvatar={item.profileAvatar}
            postImage={item.postImage}
            likes={item.likes}
            description={item.description}
            comments={item.comments}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
