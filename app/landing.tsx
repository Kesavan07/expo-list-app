import { useRouter } from "expo-router";
import { Button, StyleSheet, View } from "react-native";

const landing = () => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const router = useRouter();

  return (
    <View style={styles.mainView}>
      <Button title="Go to list page" onPress={() => router.push("/list")} />
    </View>
  );
};

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default landing;
