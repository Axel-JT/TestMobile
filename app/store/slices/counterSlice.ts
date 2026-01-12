import { createSlice } from '@reduxjs/toolkit';
//Initialisation du Reduceur compteur-Counter
const initialState = {

    value : 0 ,
}
//Création du reduceur compteur ->Counter

export const counterSlice = createSlice({

    name: 'counter',
    initialState,
    reducers: {
        increment: (state)=> {
            //Incrémentation de la valeur(action creator)
            console.log("cliqué")
            state.value+= 1
        },
        decrement:(state)=>{
            //Décrementation de la valeur
            console.log("cliqué")
            state.value-= 1
        },
        reset:(state)=>{
            //Décrementation de la valeur
            console.log("cliqué")
            state.value = 0
        },


    }
})

export const { increment, decrement, reset} = counterSlice.actions ; 
export default counterSlice.reducer ;


