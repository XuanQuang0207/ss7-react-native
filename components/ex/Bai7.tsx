import React from 'react';
import { FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

export default function Bai7() {
  const { width, height } = useWindowDimensions();

  const isPortrait = height >= width; 
  const data = [
    { id: '1', title: 'Item 1' },
    { id: '2', title: 'Item 2' },
    { id: '3', title: 'Item 3' },
    { id: '4', title: 'Item 4' },
    { id: '5', title: 'Item 5' },
    { id: '6', title: 'Item 6' },
    { id: '7', title: 'Item 7' },
  ];

  const renderItem = ({ item }: any) => (
    <View style={styles.item}>
      <Text style={styles.text}>{item.title}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.modeText}>
        Chế độ hiển thị: {isPortrait ? 'Doc' : 'Ngang'}
      </Text>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        key={isPortrait ? 'v' : 'h'}
        numColumns={isPortrait ? 1 : 2}
        columnWrapperStyle={!isPortrait ? styles.row : undefined}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  modeText: {
    textAlign: 'center',
    marginVertical: 10,
    fontSize: 16,
    fontWeight: 'bold',
  },
  row: {
    justifyContent: 'space-between',
  },
  item: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
    margin: 5,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
  },
});