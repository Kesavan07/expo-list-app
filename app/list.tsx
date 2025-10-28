/* eslint-disable react-hooks/rules-of-hooks */
import { useEffect, useState } from "react";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";

const list = () => {
  const [fullData, setFullData] = useState([]);
  const [data, setData] = useState([]);
  const [lastLoadedCount, setLastLoadedCount] = useState(15);

  const loadData = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "GET",
        }
      );
      const data = await response.json();
      setFullData(data);
      setData(data.slice(0, lastLoadedCount));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const loadMorePress = () => {
    if (data.length !== fullData.length) {
      const nextLoadedCount = lastLoadedCount + 15;
      setData([...fullData.slice(0, nextLoadedCount)]);
      setLastLoadedCount(nextLoadedCount);
    }
  };

  const renderItem = ({ item }: any) => {
    return (
      <View style={styles.item}>
        <Text>{`${item.id}. ${item.title}`}</Text>
      </View>
    );
  };

  return (
    <View style={styles.main}>
      <FlatList
        data={data}
        renderItem={renderItem}
        ListFooterComponent={() => (
          <Button title="Load More" onPress={loadMorePress} />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    flex: 1,
    paddingHorizontal: 10,
    paddingBottom: 26,
  },
  item: {
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#000",
    padding: 8,
    borderRadius: 8,
  },
});

export default list;
