/*
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'


export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <View style={styles.contenaire}>
      <Text style={styles.number}>{count}</Text>
      <TouchableOpacity
        style={styles.button1}
        onPress={() => setCount(count + 1)}>
          <Text style={styles.buttonText}>Ajouter +1</Text>
        </TouchableOpacity>

        <TouchableOpacity
        style={styles.button2}
        onPress={() => setCount(count - 1)}>
          <Text style={styles.buttonText}>Ajouter -1</Text>
        </TouchableOpacity>

      <TouchableOpacity style={styles.button3} onPress={() => setCount (0)}>
      <Text style={styles.buttonText}>Réinitialiser</Text>
      </TouchableOpacity>
      
    </View>
  );
}

//export default index

const styles = StyleSheet.create({
  contenaire: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  number: {
    fontSize: 60,
    fontWeight: 'bold',
    marginBottom: 30
  },

  button1: {
    backgroundColor: '#690012',
    padding: 15,
    margin: 10,
    borderRadius: 8
  },

   button2: {
    backgroundColor: '#dbb60f',
    padding: 15,
    margin: 10,
    borderRadius: 8
  },

   button3: {
    backgroundColor: '#035a07',
    padding: 15,
    margin: 10,
    borderRadius: 8
  },

  buttonText: {
    color: 'white',
    fontSize: 18

  },

});
*/

/*
import { StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'


export default function  NameInput() {
    const [name, setName] = useState('')
    const maxlength = 300
  return (
    <View style={styles.contenaire}>
      <TextInput style={styles.input}
      maxLength={maxlength}
       placeholder="Entre ton prénom"  
       value={name} 
       onChangeText={setName} 
    />

      <Text>
        {name.length}/{maxlength}
      </Text>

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
        borderColor: '#1641d1',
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
*/


import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, } from 'react-native';
import { Provider } from "react-redux";
import Compteur from '../components/Compteur';
import CompteurRedux from '../components/CompteurRedux';
import ModifierCompteur from '../components/ModifierCompteur';
import { store } from "../store/Store";




export default function LigghtSwitch () {
const [isOn, setisOn] = useState(false);
  return (
    <Provider store={store}>
      <View style={[styles.contenaire, 
      { backgroundColor: isOn ? '#ffeb3b' : '#333'}]}>
        <Text style={[styles.emoji, { opacity: isOn ? 1 : 0.3} ]}></Text>
        <TouchableOpacity style={[styles.button, {backgroundColor: isOn ? '#333' : '#ffeb3b'}]} onPress={ () => setisOn(!isOn)}>
          <Text style={styles.buttonText}>{isOn ? 'Éteindre': 'Allumer'} </Text>
        </TouchableOpacity>
          <Compteur />
        <CompteurRedux />
        <ModifierCompteur />
      </View>
    </Provider>
  )
}



const styles = StyleSheet.create({
  contenaire: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  emoji:{
    fontSize: 100,
    marginBottom: 40
  },

  button: {
    padding: 20,
    borderRadius: 10
  },
  buttonText: {
    fontSize: 20,
    fontWeight: 'bold'
  }


})


/*
import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';

const CharacterCountInput = ({
  maxLength = 280,
  placeholder = '',
  showCounter = true,
}) => {
  const [text, setText] = useState('');

  return (
    <View>
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={setText}
        multiline
        maxLength={maxLength}
        placeholder={placeholder}
      />
      {showCounter && (
        <View style={styles.counterContainer}>
          <Text style={styles.counter}>
            {text.length}/{maxLength}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
  },
  counterContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 5,
  },
  counter: {
    fontSize: 12,
    color: '#666',
  },
});

export default CharacterCountInput;
*/