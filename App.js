import { StatusBar } from 'expo-status-bar';
import { Alert, StyleSheet, Text, TouchableOpacity, TextInput, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ventas from './screens/Ventas';
import Ayuda from './screens/Ayuda';
import { useState } from 'react';
import {Ionicons} from '@expo/vector-icons'
const Stack = createNativeStackNavigator();
function Inventario({ navigation}) {
  const [codigo, setCodigo] = useState('');
  const [nombre, setNombre] = useState('');
  const [unidad, setUnidad] = useState('');
  const [gramos, setGramos] = useState('');
  const [precio, setPrecio] = useState('');
  const [producto, setProducto] = useState(null);
  const [productoEncontrado, setProductoEncontrado] = useState(null);
  const limpiarCampos = () => {
    setCodigo('');
    setNombre('');
    setUnidad('');
    setGramos('');
    setPrecio('');
    setProducto(null);
    setProductoEncontrado(null);
  };
  const agregarProducto = async () => {
    try {
      const response = await fetch('https://mi-api.com.mx/API.php?action=productos', {
        method:'POST',
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify({
          codigo,
          nombre,
          unidad,
          gramos,
          precio,
        }),
      });
      const data = await response.json();
      Alert.alert('Exito', `Producto agregado correctamente`);
      limpiarCampos();
    } catch(error) {
      console.error(error);
      Alert.alert('Codigo vacio', 'Completa todos los campos antes de continuar');
    }
  };
  const buscarProducto = async() => {
    if(!codigo) {
      Alert.alert('Codigo vacio', 'Ingresa un codigo antes de buscar');
      return;
    }
    try {
      const response = await fetch(`https://mi-api.com.mx/API.php?action=productos/${codigo}`);
      if(!response.ok) {
        if(response.status === 404) {
          Alert.alert('No encontrado', 'Producto no encontrado');
        } else {
          Alert.alert('Error', 'Error en la búsqueda');
        }
        return;
      }
      const data = await response.json();
      setProductoEncontrado(data);
      setNombre(data.nombre);
      setUnidad(data.unidad);
      setGramos(data.gramos);
      setPrecio(data.precio);
      Alert.alert('Éxito', `Producto encontrado: ${data.nombre}`);
    } catch (error) {
      console.error('Error al buscar el producto', error);
      Alert.alert('Error', 'No se pudo buscar el producto');
    }
  };
  const modificarProducto = async () => {
    try {
      const response = await fetch(`https://mi-api.com.mx/API.php?action=productos/${codigo}`,{
        method: 'PUT',
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify({
          nombre,
          unidad,
          gramos,
          precio,
        }),
      });
      const data = await response.json();
      Alert.alert('Exito', data.message);
      limpiarCampos();
    } catch(error) {
      console.error(error);
      Alert.alert('Error', error.message || 'No se pudo modificar el producto');
    }
  };
  const eliminarProducto = async () => {
    if(!codigo) {
      Alert.alert('Codigo vacio', 'Ingresa o busca un codigo antes de eliminar');
    }
    console.error("Codigo a eliminar:", codigo);
    try {
      const response = await fetch(`https://mi-api.com.mx/API.php?action=productos/${codigo}`, {
        method: 'DELETE'
      });
      if(response.status === 404) {
        Alert.alert('No encontrado', 'Producto no encontrado');
      } else {
        const data = await response.json();
        Alert.alert('Éxito', data.message);
        setProducto(null);
        setCodigo('');
        setNombre('');
        setUnidad('');
        setGramos('');
        setPrecio('');
      }
    } catch(error) {
      console.error(error);
      Alert.alert('Error', 'No se pudo eliminar el producto')
    }
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inventario</Text>
      <TextInput
      style={styles.input}
      placeholder='Codigo del producto'
      value={codigo}
      onChangeText={setCodigo}
      />
      <TextInput
      style={styles.input}
      placeholder='Nombre del producto'
      value={nombre}
      onChangeText={setNombre}
      />
      <TextInput
      style={styles.input}
      placeholder='Unidad del producto'
      value={unidad}
      onChangeText={setUnidad}
      keyboardType='numeric'
      />
      <TextInput
      style={styles.input}
      placeholder='Gramos del producto'
      value={gramos}
      onChangeText={setGramos}
      keyboardType='numeric'
      />
      <TextInput
      style={styles.input}
      placeholder='Precio del producto'
      value={precio}
      onChangeText={setPrecio}
      keyboardType='numeric'
      />
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.button} onPress={agregarProducto}>
          <Ionicons name='save-outline' size={24} color='white'/>
          <Text style={styles.additionalText}>Registrar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={buscarProducto}>
          <Ionicons name='search-outline' size={24} color='white'/>
          <Text style={styles.additionalText}>Buscar</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.button} onPress={modificarProducto}>
          <Ionicons name='create-outline' size={24} color='white'/>
          <Text style={styles.additionalText}>Modificar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={eliminarProducto}>        
            <Ionicons name='trash-outline' size={24} color='white'/>
          <Text style={styles.additionalText}>Eliminar</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.buttonRow}>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Ventas")}>
            <Ionicons name='cart-outline' size={24} color='white'/>
        <Text style={styles.additionalText}>Ventas</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Ayuda")}>
          <Ionicons name='help-outline' size={24} color='white'/>
        <Text style={styles.additionalText}>Ayuda</Text>
      </TouchableOpacity>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name='Inventario' component={Inventario} options={{ headerShown: false }}/>
        <Stack.Screen name='Ventas' component={Ventas} options={{ headerShown: false }}/>
        <Stack.Screen name='Ayuda' component={Ayuda} options={{ headerShown: false }}/>
      </Stack.Navigator>
    </NavigationContainer>
  )
}
const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: '#F8BE00',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title:{
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2B2B2B',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginTop: 20,
    paddingHorizontal: 10,
    width: '80%',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginTop: 20,
  },
  button: {
    backgroundColor: "#4A00F8",
    padding: 8,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  additionalText:{
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
