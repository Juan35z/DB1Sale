import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, Text, TextInput, View, TouchableOpacity, Alert } from "react-native";
import {Ionicons} from '@expo/vector-icons'
export default function Ventas() {
    const [Codigo, setCodigo] = useState('');
    const [Nombre, setNombre] = useState('');
    const [Unidad, setUnidad] = useState('');
    const [Gramos, setGramos] = useState('');
    const [Precio, setPrecio] = useState('');
    const [producto, setProducto] = useState(null);
    const [productoEncontrado, setProductoEncontrado] = useState(null);
    const limpiarCampos = () => {
        setCodigo('');
        setNombre('');
        setUnidad('');
        setGramos('');
        setPrecio('');
        setProducto(null);
        setProductoEncontrado(null)
    };
    const agregarVenta = async() => {
        try {
            const response = await fetch('https://mi-api.com.mx/API.php?action=ventas', {
                method: 'POST',
                headers: {'Content-Type' : 'application/json'},
                body: JSON.stringify({
                    Codigo,
                    Nombre,
                    Unidad,
                    Gramos,
                    Precio,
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
    const buscarVenta = async () => {
        if(!Codigo) {
            Alert.alert('Codigo vacio', 'Ingresa un codigo antes de buscar');
            return;
        }
        try {
            const response = await fetch(`https://mi-api.com.mx/API.php?action=ventas/${Codigo}`);
            if(!response.ok) {
                if(response.status === 404) {
                    Alert.alert('No encontrado', 'Venta no encontrada')
                } else {
                    Alert.alert('Error', 'Error en la búsqueda');
                }
                return;
            }
            const data = await response.json();
            setProductoEncontrado(data);
            setNombre(data.Nombre);
            setUnidad(data.Unidad);
            setGramos(data.Gramos);
            setPrecio(data.Precio);
            Alert.alert('Éxito', `Venta encontrada: ${data.Nombre}`);
        } catch (error) {
            console.error('Error al buscar el producto', error);
                  Alert.alert('Error', 'No se pudo buscar la Venta');
        }
    };
    const modifcarVenta = async() => {
        try {
            const response = await fetch(`https://mi-api.com.mx/API.php?action=ventas/${Codigo}`, {
                method:'PUT',
                headers: {'Content-Type' : 'application/json'},
                body: JSON.stringify({
                    Nombre,
                    Unidad,
                    Gramos,
                    Precio,
                }),
            });
            const data = await response.json();
            Alert.alert('Exito', 'Producto modificado correctamente');
        } catch (error) {
            console.error(error);
            Alert.alert('Error', error.message || 'No se pudo modificar el producto');
        }
    };
    const eliminarVenta = async() => {
        if(!Codigo) {
            Alert.alert('Codigo vacio', 'Ingresa o busca un codigo antes de eliminar')
        }
        console.log("Codigo a eliminar:", Codigo);
        try {
            const response = await fetch(`https://mi-api.com.mx/API.php?action=ventas/${Codigo}`, {
                method: 'DELETE'
            });
            if (response.status === 404) {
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
            Alert.alert('Error', 'No se pudo eliminar el producto');
        }
    } ;
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Ventas</Text>
            <TextInput
            style={styles.input}
            placeholder="Codigo del producto"
            value={Codigo}
            onChangeText={setCodigo}
            />
            <TextInput
            style={styles.input}
            placeholder="Nombre del producto"
            value={Nombre}
            onChangeText={setNombre}
            />
            <TextInput
            style={styles.input}
            placeholder="Unidad del producto"
            value={Unidad}
            onChangeText={setUnidad}
            keyboardType="numeric"
            />
            <TextInput
            style={styles.input}
            placeholder="Gramos del producto"
            value={Gramos}
            onChangeText={setGramos}
            keyboardType="numeric"
            />
            <TextInput
            style={styles.input}
            placeholder="Precio del producto"
            value={Precio}
            onChangeText={setPrecio}
            keyboardType="numeric"
            />
            <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.button} onPress={agregarVenta}>
                    <Ionicons name='save-outline' size={24} color='white'/>
                    <Text style={styles.additionalText}>Registrar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button} onPress={buscarVenta}>
                    <Ionicons name='search-outline' size={24} color='white'/>
                    <Text style={styles.additionalText}>Buscar</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.button} onPress={modifcarVenta}>
                    <Ionicons name='create-outline' size={24} color='white'/>
                    <Text style={styles.additionalText}>Modificar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button} onPress={eliminarVenta}>
                    <Ionicons name='trash-outline' size={24} color='white'/>
                    <Text style={styles.additionalText}>Eliminar</Text>
                </TouchableOpacity>
            </View>
            <StatusBar style="auto"/>
        </View>
    );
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