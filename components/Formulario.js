
import React, {useState} from 'react';
import {StyleSheet, View, Text, TextInput, TouchableWithoutFeedback, Animated, Alert} from 'react-native';
import { Picker } from '@react-native-picker/picker';

function Formulario({busqueda, guardarBusqueda, guardarConsultar}) {
  const {pais, ciudad}= busqueda;

 const [animacionBoton] = useState(new Animated.Value(1));
 const animacionEntrada = () =>{
     Animated.spring(animacionBoton,{
      toValue:.75,
      useNativeDriver: true,
     }).start();
 }

 const animacionSalida = () => {
  Animated.spring(animacionBoton, {
    toValue: 1, 
    useNativeDriver: true,
  }).start();
};

const estiloAnimacion = () => {
  return {
    transform: [{ scale: animacionBoton }]
  };
};

const consultarClima = () =>{
  if(pais.trim() ==='' || ciudad.trim() ===''){
    Alert.alert('Error', 'Agrega ciudad y país para la busqyeda', [{text:'Entendido'}])
  }else{
     guardarConsultar(true)
  }
}
  return (
     <>
     <View style={styles.formulario}>
        <View>
           <TextInput 
           value={ciudad}
           style={styles.input}
           onChangeText={ciudad => guardarBusqueda({...busqueda, ciudad})}
           placeholder='Ciudad'
           placeholderTextColor='#666'/>
        </View>
        <View>
            <Picker 
            selectedValue={pais}
            onValueChange={pais=> guardarBusqueda({...busqueda, pais})}
            itemStyle={{height:120, backgroundColor:'#fff'}}>
                <Picker.Item label='--Seleccione un pais--' value=''/>
                <Picker.Item label='Estados Unidos' value='US'/>
                <Picker.Item label='México' value='MX'/>
                <Picker.Item label='Argentina' value='AR'/>
                <Picker.Item label='Colombia' value='CO'/>
                <Picker.Item label='Costa rica' value='CR'/>
                <Picker.Item label='España' value='ES'/>
                <Picker.Item label='Peru' value='PE'/>
            </Picker>
        </View>
        <TouchableWithoutFeedback
         onPressIn={() => animacionEntrada()}
         onPressOut={() =>animacionSalida()}
         onPress={() => consultarClima()}
        >
            <Animated.View 
            style={[styles.btnBuscar, estiloAnimacion()]}>
                <Text style={styles.txtBuscar}>
                    Buscar Clima
                </Text>
            </Animated.View>
        </TouchableWithoutFeedback>
     </View>
     </>
  );
}

const styles = StyleSheet.create({
  input:{
    padding:10,
    height:50,
    backgroundColor:'#fff',
    fontSize:20,
    marginBottom:20,
    textAlign:'center',
  },
  btnBuscar:{
  marginTop:50,
  backgroundColor:'#000',
  padding:10,
  justifyContent:'center',
  },
  txtBuscar:{
   color:'#fff',
   fontWeight:'bold',
   textTransform:'uppercase',
   textAlign:'center',
   fontSize:18,
  },
});

export default Formulario;
