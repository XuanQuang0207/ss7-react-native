import React, { useEffect, useState } from 'react';
import { View } from 'react-native';

export default function Bai2() {
    const [time, setTime] = useState<string>(new Date().toLocaleTimeString());
    useEffect(()=>{
        const inveralId = setInterval(()=>{
            setTime(new Date().toLocaleTimeString());
        },1000)
        return ()=>clearInterval(inveralId)
    },[])
  return (
    <View>
        Thoi gian hien tai: {time}
    </View>
  )
}
