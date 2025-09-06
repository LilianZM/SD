import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AdmisionesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Proceso de Admisión</Text>
      <Text style={styles.item}>1️⃣ Solicitud en línea</Text>
      <Text style={styles.item}>2️⃣ Documentos requeridos</Text>
      <Text style={styles.item}>3️⃣ Entrevista</Text>
      <Text style={styles.item}>4️⃣ Resultados</Text>

      <Text style={styles.subtitle}>Documentos:</Text>
      <Text style={styles.row}>• Copia de cédula</Text>
      <Text style={styles.row}>• Certificado de estudios</Text>
      <Text style={styles.row}>• Foto tamaño carnet</Text>

      <Text style={styles.subtitle}>Fechas:</Text>
      <Text style={styles.row}>📅 Límite: 30 de septiembre</Text>
      <Text style={styles.row}>📅 Entrevistas: octubre</Text>
      <Text style={styles.row}>📅 Resultados: noviembre</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 10,
    color: '#3d0066',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 18,
    marginBottom: 8,
    color: '#3d0066',
    textAlign: 'center',
  },
  item: {
    marginBottom: 6,
    color: '#ffae00ff',
    textAlign: 'center',
  },
  row: {
    marginBottom: 4,
    color: '#ffae00ff',
    textAlign: 'center',
  },
});
