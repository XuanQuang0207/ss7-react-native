import React, { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ThemeContext } from './ThemeContext';

export default function Child() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  return (
    <View style={[styles.box, isDark ? styles.darkBox : styles.lightBox]}>
      <Text style={[styles.text, isDark && styles.darkText]}>
        Đây là Component Con
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  lightBox: {
    backgroundColor: '#fff',
  },
  darkBox: {
    backgroundColor: '#333',
  },
  text: {
    color: '#000',
  },
  darkText: {
    color: '#fff',
  },
});