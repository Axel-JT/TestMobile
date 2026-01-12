import { StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'


export default function  NameInput() {
    const [name, setname] = useState('');
  return (
    <View style={styles.contenaire}>
      <TextInput style={styles.input} placeholder="Entre ton prénom" value={name} onChangeText={setname}/>
      <Text style={styles.greeting}>
        {name ? `Bonjour ${name} !` : 'Entre ton prenom ce-dessous'}

      </Text>
    </View>
  )
}


const styles = StyleSheet.create({
    contenaire: {
        flex: 1,
        justifyContent: 'center',
        padding: 20
    },

    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 15,
        fontSize: 18,
        borderRadius: 8
    },

    greeting:{
        fontSize: 24,
        marginTop: 30,
        textAlign: 'center',
        color: '#333'
    }


})