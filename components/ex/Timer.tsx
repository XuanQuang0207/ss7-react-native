import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

export default function Timer() {
    const [time, setTime] = useState<number>(0);
    useEffect(()=>{
        const intervalId = setInterval(()=>{
            console.log("time: ", time );
            setTime(prev=>prev+1);
            // neu nhu muon dang ky side effect thi phai dua vao trong useEffect de xu ly
            // truc khi unmount component thi can phai don dep
            
        },1000)
        return ()=>clearInterval(intervalId);
    },[time])
    
  return (
    <View>
        <Text>Timer: {time}</Text>
    </View>
  )
}