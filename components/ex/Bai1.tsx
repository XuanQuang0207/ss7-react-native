import React, { useState } from 'react';
import { Button, Text, View } from 'react-native';

export default function Bai1() {
    const [count,setCount]= useState<number>(0);
    const handleUp=()=>{
        setCount(count+1);
    }
    const handleDown=()=>{
        setCount(count-1);
    }
  return (
    <View>
        <Text>Count : {count}</Text>
        <Button title='Tang' onPress={()=>handleUp()}></Button>
        <Button title='Giam' onPress={()=>handleDown()}></Button>
    </View>
  )
}