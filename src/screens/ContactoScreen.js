import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button, Alert } from 'react-native';

export default function ContactoScreen() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState('');

  const enviarFormulario = () => {
    if (!nombre || !correo || !mensaje) {
      Alert.alert('Error', 'Por favor completa todos los campos.');
      return;
    }
    Alert.alert('Mensaje enviado', `Gracias ${nombre}, nos pondremos en contacto contigo.`);
    setNombre('');
    setCorreo('');
    setMensaje('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contacto</Text>
      <Text style={styles.row}>📍 Av. de la Prensa N37-123 y Cuero y Caicedo</Text>
      <Text style={styles.row}>📞 +593 2-244-0000</Text>
      <Text style={styles.row}>📧 info@isujapon.edu.ec</Text>

      <Text style={styles.subtitle}>Escríbenos</Text>
      <TextInput
        style={styles.input}
        placeholder="Tu nombre"
        value={nombre}
        onChangeText={setNombre}
      />
      <TextInput
        style={styles.input}
        placeholder="Tu correo"
        keyboardType="email-address"
        value={correo}
        onChangeText={setCorreo}
      />
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Tu mensaje"
        multiline
        value={mensaje}
        onChangeText={setMensaje}
      />
      <View style={{ marginTop: 8 }}>
        <Button title="Enviar" onPress={enviarFormulario} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 8,
    color: '#0f172a',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '700',
    marginVertical: 12,
    color: '#111827',
    textAlign: 'center',
  },
  row: {
    marginBottom: 6,
    color: '#334155',
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
  },
});
