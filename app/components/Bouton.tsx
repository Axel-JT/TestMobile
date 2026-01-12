import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Bouton = () => {
  return (
    <View style={styles.content}>
      <Text style={styles.val}>Valider</Text>
    </View>
  )
}

export default Bouton

const styles = StyleSheet.create({

    content:{
        backgroundColor: 'brown',
        marginTop: 8,
        width: 50,
        height: 20,
        borderRadius: 8
    },

    val:{
        color: 'white',
        fontFamily: 'Poppins',
        fontWeight: 'bold'
    }

})