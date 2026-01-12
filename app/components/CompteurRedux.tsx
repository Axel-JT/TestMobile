import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { useSelector } from 'react-redux'

const CompteurRedux = () => {
    //Lecture de counter dans le store
    const count = useSelector((state) => state.counter.value)
  return (
    <View>
      <Text>CompteurRedux {count} </Text>
    </View>
  )
}

export default CompteurRedux

const styles = StyleSheet.create({})