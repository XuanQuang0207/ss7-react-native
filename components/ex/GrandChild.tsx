import { ThemeContext } from '@react-navigation/native';
import React, { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function GrandChild() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  return (
    <View style={[styles.box, isDark ? styles.darkBox : styles.lightBox]}>
      <Text style={[styles.text, isDark && styles.darkText]}>
        Tôi là Component Cháu
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    padding: 10,
    borderRadius: 6,
    marginTop: 10,
  },
  lightBox: {
    backgroundColor: '#fff',
  },
  darkBox: {
    backgroundColor: '#555',
  },
  text: {
    color: '#000',
  },
  darkText: {
    color: '#fff',
  },
});