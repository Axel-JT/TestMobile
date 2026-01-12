import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { decrement, increment, reset } from '../store/slices/counterSlice';

const ModifierCompteur = () => {
    const dispatch = useDispatch();

  return (
    <View>
      <Text>ModifierCompteur</Text>
      <Button title='Plus' onPress={()=>dispatch(increment())}/> 
        <Button title='Plus' onPress={()=>dispatch(decrement())}/> 
        <Button title='Plus' onPress={()=>dispatch(reset())}/>
    </View>
  )
}

export default ModifierCompteur

const styles = StyleSheet.create({})