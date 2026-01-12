import {Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { FlatList } from 'react-native'



const Todo = () => {
    //Initialisation des variables d'état
    const [tache,setTache] = useState()
    const [dataTaches, setDataTaches] = useState([])
    //fonction pour enregsitrer une tâche 

    const saveTache = () => {

        console.log('valeur text input', tache)

    
        if (tache === "") {
            Alert.alert('Erreur', 'Veuillez entre une tâche');
            return;
        }
      //fin de la vérification
      //Formatage dMune tâche c'est un objet

      const newTache = { id: Date.now().toString,
        tache: tache,
        complet: false,

       }
       console.log(newTache)
       //Ajouter la nouvelle tâche au tableau de tâches
       setDataTaches({...dataTaches, newTache})
    }
      //Rendu d'une tâche
        const renderTache = ({item}) => {

            return (
                    <View>
                        <Text>
                            {item.tache}
                        </Text>
                    </View>


            )
            //Fin rendu d'une tâche
        }


  return (
    <View style={styles.content}>
      <Text style= {styles.title}>Mon gestionnaiere de tâches</Text>
      <TextInput value={tache}
                style={{color:'#ffff'}}
                onChangeText={setTache}
                placeholder='Saisir une tâche'/>
        <Button title='Ajouter'
                onPress={saveTache}/>
        <FlatList 
                data={dataTaches}
                renderItem={renderTache}
                keyExtractor={item => item.id}  
                />
    </View>

    
  )
}

export default Todo

const styles = StyleSheet.create({

    content: {
        flex: 1,
        backgroundColor: 'rgba(5, 88, 88, 1)',
    },

    title: {
        color: 'white',
        fontSize: 25,
        fontWeight: '600',
        padding: 10,

    }
})