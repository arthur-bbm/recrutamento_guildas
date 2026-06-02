import { StyleSheet, Text, View, Button, FlatList, Image, TextInput, } from 'react-native';
import { useState } from 'react'

export default function App() {

  const [nome, setNome] = useState()
  const [classe, setClasse] = useState()
  const [proficiencia, setProficiencia] = useState()
  const [nivel, setNivel] = useState()
  const [erroNome, setErroNome] = useState()
  const [erroClasse, setErroClasse] = useState()
  const [erroProficiencia, setErroProficiencia] = useState()
  const [erroNivel, setErroNivel] = useState()

  const [herois, setHerois] = useState([])

  function recrutar_heroi() {
    if (nome.trim() != ''){
      setErroNome(undefined)
    } else {
      setErroNome('O nome deve ser definido')
      return
    }

    if (classe.trim() != ''){
      setErroClasse(undefined)
    } else {
      setErroClasse('A classe deve ser definida')
      return
    }

    if (proficiencia.trim() != ''){
      setErroProficiencia(undefined)
    } else {
      setErroProficiencia('A proficiencia deve ser definida')
      return
    }

    if ((/^\d+$/.test(nivel) || nivel >= 0) && nivel.trim() != '') {
      setErroNivel(undefined)
    } else {
      setErroNivel('Nivel deve possuir apenas numeros positivos')
      return
    }

    setHerois([...herois, { id: String(Date.now()), nome: nome, classe: classe, proficiencia: proficiencia, nivel: nivel }])

    setNome('');
    setClasse('');
    setProficiencia('');
    setNivel('');

    alert('Heroi recrutado')
  }

  function removerHeroi(id) {
    const menosHerois = herois.filter(item => item.id != id)
    setHerois(menosHerois)
  }

  return (
    <View style={styles.container}>
      <View style={styles.viewInput}>
        <TextInput onChangeText={setNome} placeholder='Nome' style={styles.input} />
        {erroNome && <Text style={{ color: 'red' }}>{erroNome}</Text>}
        <TextInput onChangeText={setClasse} placeholder='ex: Rogue, Shadow Priest, Enhancement Shaman' style={styles.input} />
        {erroClasse && <Text style={{ color: 'red' }}>{erroClasse}</Text>}
        <TextInput onChangeText={setProficiencia} placeholder='Proficiencia' style={styles.input} />
        {erroProficiencia && <Text style={{ color: 'red' }}>{erroProficiencia}</Text>}
        <TextInput onChangeText={setNivel} placeholder='Nível' style={styles.input} />
        {erroNivel && <Text style={{ color: 'red' }}>{erroNivel}</Text>}
      </View>
      <Button onPress={recrutar_heroi} title='Recrutar Herói' />
      <FlatList
        data={herois}
        keyExtractor={id => nome.id}
        renderItem={({ item }) => (
          <View style={styles.viewItem}>
            <View style={{ margin: 20 }}>
              <Text style={styles.item} >Nome - {item.nome}</Text>
              <Text style={styles.item} >Classe - {item.classe}</Text>
              <Text style={styles.item} >Proficiencia - {item.proficiencia}</Text>
              <Text style={styles.item} >Lvl - {item.nivel}</Text>
            </View>
            <Button onPress={() => removerHeroi(item.id)} title='Executar herói' color={'red'}/>
          </View>
        )} />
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
  viewInput: {
    padding: 20,
    justifyContent: 'space-between'
  },
  input: {
    borderColor: 'black',
    borderWidth: 1,
    borderRadius: 5,
    width: 350,
    margin: 8,
    padding: 5,
  },
  viewItem: {
    borderRadius: 10,
    backgroundColor: '#ddd',
    width: 200,
    margin: 20,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  item: {
    fontWeight: 'bold',
    padding: 2,
  },
});
