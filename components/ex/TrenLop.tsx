import Timer from '@/components/ex/Timer';
import { useNetInfo } from '@react-native-community/netinfo';
import { useState } from 'react';
import { Button, SafeAreaView, Text, TextInput, View } from 'react-native';

interface Student {
  studentName?: string;
  email?: string;
  password?: string;
  address?: string;
}

export default function TrenLop() {
  const [count, setCount] = useState<number>(0);
  const [student, setStudent] = useState<Student>({
    studentName: "",
    email: "",
    password: "",
    address: ""
  });
  const [isShow, setIsShow] = useState<Boolean>(false);

  // lay ra kết nối mạng
  const netInfo = useNetInfo();

  const handleUp = () => {
    setCount(count + 1);
  };

  return (
    <SafeAreaView>
      <View>
        <Text>React hook</Text>
        <Text>Count: {count}</Text>
        <Button title="Up" onPress={handleUp} />

        <TextInput
          placeholder="Username"
          value={student.studentName}
          onChangeText={(value) =>
            setStudent({ ...student, studentName: value })
          }
        />
      </View>

      <Button title={isShow ? "an" : "hien"} onPress={()=>setIsShow(!isShow)}></Button>

      {
        isShow && <Timer></Timer>
      }

      <Text>-----------------</Text>
      <Text>Trang thai ket noi mang: {netInfo.isConnected ? "Online" : "Offline"}</Text>
      <Text>Loai mang dang ket noi: {netInfo.type}</Text>
    </SafeAreaView>
  );
}