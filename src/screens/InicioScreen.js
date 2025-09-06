import React from 'react';
import { View, Text, StyleSheet, Image, SafeAreaView } from 'react-native';

export default function InicioScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>

        {/* Título solito */}
        <Text style={styles.title}>Bienvenido a ISUJ</Text>
        <Text style={styles.subtitle}>Explora nuestros diversos programas acádemicos y descubre tu camino hacia el éxito en el Instituto Superior Universitario Japón</Text>
<Text style={styles.sectionTitle}>Destacados</Text>
        {/* Tarjeta 1 */}
        <View style={styles.cardRow}>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Próximo Evento</Text>
            <Text style={styles.cardText}>Feria de Carreras 2025</Text>
          </View>
          <Image
            source={{
              uri: 'https://tse2.mm.bing.net/th/id/OIP.VLG-dMsH67wFfMszXkOXLAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3',
            }}
            style={styles.cardImage}
          />
        </View>

        {/* Tarjeta 2 */}
        <View style={styles.cardRow}>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Fecha Límite de Solicitud</Text>
            <Text style={styles.cardText}>30 de septiembre</Text>
          </View>
          <Image
            source={{
              uri: 'https://tse2.mm.bing.net/th/id/OIP.VLG-dMsH67wFfMszXkOXLAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3',
            }}
            style={styles.cardImage}
          />
        </View>

        {/* Tarjeta 3 */}
        <View style={styles.cardRow}>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Historias de Éxito</Text>
            <Text style={styles.cardText}>Lee testimonios de exalumnos.</Text>
          </View>
          <Image
            source={{
              uri: 'https://tse2.mm.bing.net/th/id/OIP.VLG-dMsH67wFfMszXkOXLAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3',
            }}
            style={styles.cardImage}
          />
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff', // negro profundo
    padding: 20,
    paddingTop: 60,
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#ffcc00', // amarillo vibrante
  },
  subtitle:{fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#3d0066',
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    backgroundColor: '#3d0066', // morado oscuro
    borderRadius: 12,
    padding: 10,
  },
  cardImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginLeft: 12,
    borderWidth: 2,
    borderColor: '#ffcc00', // borde amarillo
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffcc00', // amarillo
    marginBottom: 4,
  },
  cardText: {
    fontSize: 14,
    color: '#ffffff', // blanco para contraste
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'right',
    marginBottom: 10,
    color: '#ffcc00',
  },
} );
