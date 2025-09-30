import { useNetInfo } from '@react-native-community/netinfo';
import React from 'react';
import { Text, View } from 'react-native';

export default function Bai4() {
      const netInfo = useNetInfo();
  return (
    <View>
        <Text>Trang chu</Text>
        {!netInfo.isConnected && (
        <Text style={{ color: 'red' }}>Không có kết nối Internet</Text>
        )}
        <Text>Co ket noi mang khong? {netInfo.isConnected ? "Co": "Khong"}</Text>
        <Text>Loai ket noi mang: {netInfo.type}</Text>
    </View>
  )
}