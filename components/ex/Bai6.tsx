import React, { useContext } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import Child from './Child';
import GrandChild from './GrandChild';
import { ThemeContext } from './ThemeContext';

export default function Bai6() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const isDark = theme === 'dark';

  return (
    <View style={[styles.container, isDark ? styles.dark : styles.light]}>
      <Text style={[styles.title, isDark && styles.darkText]}>Theme Switcher</Text>
      <Switch value={isDark} onValueChange={toggleTheme} />
      {theme === 'dark' ? <Child /> : <GrandChild />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  light: {
    backgroundColor: '#f2f2f2',
  },
  dark: {
    backgroundColor: '#000',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000',
  },
  darkText: {
    color: '#fff',
  },
});