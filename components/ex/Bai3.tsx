import React, { useRef } from 'react';
import { Button, TextInput, View } from 'react-native';

export default function Bai3() {
    const inputRef = useRef<TextInput>(null);

    const handleFocus = () => {
    inputRef.current?.focus();
  };

  return (
    <View>
        <TextInput ref={inputRef} placeholder='input'></TextInput>
        <Button title='fucos vao input' onPress={handleFocus}></Button>
    </View>
  )
}