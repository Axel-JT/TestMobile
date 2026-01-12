import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Chocolat = ({ couleur, marque}) => {
    
  return (
    <View style={styles.content}>
      <Text >Chocolat {couleur} { marque}!</Text>
    </View>
  )
}

export default Chocolat

const styles = StyleSheet.create({
    content: {
        backgroundColor: 'white',
        width: 100,
        height: 50,
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center'
    }

    /*choco: {
        color: 'darkred',
        fontFamily: 'Poppins',
        fontWeight: 'bold'
    }*/


    




})