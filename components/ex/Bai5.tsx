import React, { useReducer, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';

interface List{
    id: number,
    name:string,
    completed: boolean
}

type Action = | {type: 'ADD_TODO'; payload: string} | {type: 'TOGGLE_TODO'; payload: number} | {type: 'DELETE_TODO'; payload: number};

const todoReducer = (state: List[], action: Action): List[]=>{
    switch (action.type) {
        case 'ADD_TODO':
            const newTodo: List={
                id: Math.floor(Math.random() * 1000000),
                name: action.payload,
                completed: false
            }
            return [...state, newTodo];
        case 'TOGGLE_TODO':
            return state.map(l=>l.id === action.payload ? {...l, completed: !l.completed}:l);
        case 'DELETE_TODO':
            return state.filter(todo => todo.id !== action.payload);
        default:
            return state;
    }    
}

export default function Bai5() {
    const [text, setText] = useState<string>("");
  const [todos, dispatch] = useReducer(todoReducer, []);
  const handleAdd=()=>{
    if(text.trim()===''){
        return;
    }
    dispatch({type: 'ADD_TODO', payload: text})
    setText('')
  }
  return (
    <View>
        <View style={styles.inputContainer}>
            <TextInput placeholder='Nhap cong viec' value={text} onChangeText={setText}></TextInput>
            <Button title='Them' onPress={handleAdd}></Button>
        </View>
        <FlatList data={todos} 
            keyExtractor={item=> item.id.toString()} 
            renderItem={({ item }) => (
            <View style={styles.inputContainer}>
                <Text>{item.name}</Text>
                <Button title='X' onPress={() => dispatch({ type: 'DELETE_TODO', payload: item.id })}></Button>
            </View>
        )}/>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  inputContainer: { flexDirection: 'row', marginBottom: 20 },
  input: { flex: 1, borderWidth: 1, borderColor: 'gray', paddingHorizontal: 10 },
  todoItem: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  todoText: { fontSize: 16 },
});