import { StyleSheet, Text, View, Button, FlatList, Image, TextInput, } from 'react-native';
import { useState } from 'react'

export default function App() {

  const[nome,setNome] = useState()
  const[classe,setClasse] = useState()
  const[proficiencia,setProficiencia] = useState()
  const[nivel,setNivel] = useState()

  //function verificar_digitos(string) {
  //  if (/[^0-9]/g.test(string)) {
  //    setNivel(string)
  //  }
  //  setErro('Digite apenas números')
  //} 


  return (
    <View style={styles.container}>
      <TextInput placeholder='Nome' style={styles.input}/>
      <TextInput placeholder='ex: Rogue, Shadow Priest, Enhancement Shaman' style={styles.input}/>
      <TextInput placeholder='Proficiencia' style={styles.input}/>
      <TextInput placeholder='Nível' style={styles.input}/>
      <Button title='Recrutar Herói' style={styles.input}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    borderColor: 'black',
    borderWidth: 1,
    borderRadius: 5,
    width: 350,
    marginBottom: 12,
    padding: 5,
  }
});
