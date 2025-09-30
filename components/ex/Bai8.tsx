import useDebounce from '@/hooks/useDebounce';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    if (debouncedQuery) {
      console.log('Goi API thanh cong');
    }
  }, [debouncedQuery]);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Tìm kiếm:</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập từ khóa..."
        value={query}
        onChangeText={setQuery}
      />
      <Text style={styles.result}>
        Giá trị debounce: {debouncedQuery}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 6,
    marginBottom: 20,
  },
  result: {
    fontSize: 16,
    fontStyle: 'italic',
  },
});