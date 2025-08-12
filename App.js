
import React, {useState, useEffect} from 'react';
import {StyleSheet, View, TouchableWithoutFeedback, Keyboard, Alert } from 'react-native';
import Formulario from './components/Formulario';
import Clima from './components/Clima';

function App() {
const [busqueda, guardarBusqueda] = useState({
   ciudad:'',
   pais:'',
})
const [consultar, guardarConsultar] = useState(false);
const [resultado, guardarResultado] =useState({})
const [bgcolor, guardarBgcolor] = useState('rgb(71, 149, 212)')

const {ciudad, pais} = busqueda;

useEffect(() =>{
  const consultarClima = async () =>{
    if(consultar){
    const apiId = '221f66a16859c7f0056dd636e55620a2';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad},${pais}&appid=${apiId}`;
    try{
     const respuesta = await fetch(url);
     const resultado =await respuesta.json();
     guardarResultado(resultado);
     guardarConsultar(false)

     const kelvin = 273.15;
     const {main} =resultado;
     const actual= main.temp - kelvin;

     if(actual < 11){
      guardarBgcolor('rgb(105, 108, 149)')
     } else if(actual >= 10 && actual < 25){
      guardarBgcolor('rgb(71, 149, 212)')
     }else{
      guardarBgcolor('rgb(178, 28, 61)')
     }

    }catch(error){
        Alert.alert('Error', 'No hay resultados, cambia la ciudad o país', [{text:'Entendido'}])
    }
    }
  }
  consultarClima();
}, [consultar])


  const ocultarTeclado = () =>{
    Keyboard.dismiss();
  }

  const bgcolorApp ={
    backgroundColor: bgcolor
  }

  return (
<>
<TouchableWithoutFeedback onPress={() => ocultarTeclado()}>
<View style={[styles.app, bgcolorApp]}> 
  <View style={styles.contenido}>
    <Clima
    resultado={resultado}
    />
    <Formulario
      busqueda={busqueda}
      guardarBusqueda={guardarBusqueda}
      guardarConsultar={guardarConsultar}
    />
  </View>
</View>
</TouchableWithoutFeedback>
</>
  );
}

const styles = StyleSheet.create({
  app:{
    flex:1,
    justifyContent:'center',
  },
  contenido:{
    marginHorizontal:'2.5%'
  }
});

export default App;
