import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, ScrollView } from 'react-native';
import Formulario from '../components/Formulario';

export default function CarrerasScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [carreraSeleccionada, setCarreraSeleccionada] = useState(null);
  const [requisitosVisible, setRequisitosVisible] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  const requisitos = [
    '4 Fotos tamaño carnet',
    '2 Copias a color de cédula de ciudadanía',
    '2 Copias a color papeleta de votación',
    '2 Copias a color título bachiller (notariado)',
    '2 Copias a color de acta de grado (notariado)',
    'Pago de matrícula',
  ];

  const carreras = [
    { id: 1, nombre: 'Enfermería', descripcion: 'Brindan asistencia en atención primaria, secundaria y terciaria y cuidado del individuo, familia y la comunidad por medio de los conocimientos, técnicas y procedimientos de enfermería básica adquiridos durante su formación académica bajo la supervisión del profesional respectivo, implementando las políticas de salud plasmadas en el Sistema Nacional de Salud y los principios y normas éticas establecidas por la Autoridad Sanitaria Nacional, demostrando siempre responsabilidad, compromiso y calidad durante la atención brindada.' },
    { id: 4, nombre: 'Administración de Empresas', descripcion: 'Desarrolla a lo largo de su formación, valores éticos, responsabilidad social, contribuyendo con el bien común, la solidaridad y la justicia social, y su aplicación se basa en la toma de decisiones relacionados con las técnicas y las herramientas, ya que estará encaminada para cumplir con la economía, sociedad y ambiente, además de los saberes y culturas de las organizaciones a través de la responsabilidad social.' },
    { id: 5, nombre: 'Marketing', descripcion: 'Tiene como objetivo “entregar a la sociedad tecnólogos con conocimientos académicos, teórico prácticos, operativos y humanísticos; preparados científica y tecnológicamente para iniciar y administrar pequeñas, medianas y grandes empresas, con aplicación de la investigación, Mercadeo, Producción y Administración; comprendido con el desarrollo sostenido y sustentable del país, con un liderazgo firme y solidario, que contribuyan al desarrollo comercial y económico de las empresas, se involucren en el proceso socio económico de producción e inversión, que contribuyan con el desarrollo social, humano, además formar profesionales capacitados, científica, técnica y éticamente, para desempeñarse en las áreas de Investigación de mercados, marketing y ventas de nuestro País.' },
    { id: 6, nombre: 'Desarrollo de Software', descripcion: 'Formar profesionales capaces de gestionar actividades de trabajo relacionadas a procesos de diseño y desarrollo de software, automatización de procesos en áreas de soporte de infraestructura tecnológica, soporte de redes de datos, gestión de proyectos tecnológicos, con destrezas para operar sistemas informáticos basados en los fundamentos de diseño de estructuras y plataformas informáticas con estándares internacionales. La metodología de enseñanza es teórica – práctica, puesto que los proyectos que se realizan en diferentes organizaciones les permiten a los estudiantes realizar trabajos de observación y diagnóstico relacionado a las actividades de la carrera.' },
  ];

  const abrirModal = (carrera) => {
    setCarreraSeleccionada(carrera);
    setModalVisible(true);
  };

  const cerrarModal = () => {
    setModalVisible(false);
    setCarreraSeleccionada(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Carreras</Text>

      <TouchableOpacity
        style={styles.item}
        onPress={() => setRequisitosVisible(!requisitosVisible)}
      >
        <Text style={styles.itemText}>Requisitos de Ingreso</Text>
      </TouchableOpacity>
      {requisitosVisible && (
        <View style={styles.requisitosContainer}>
          {requisitos.map((req, idx) => (
            <Text key={idx} style={styles.reqText}>• {req}</Text>
          ))}
        </View>
      )}

      <ScrollView style={{ marginTop: 10 }}>
        {carreras.map((carrera) => (
          <TouchableOpacity
            key={carrera.id}
            style={styles.item}
            onPress={() => abrirModal(carrera)}
          >
            <Text style={styles.itemText}>{carrera.nombre}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={styles.btnForm}
          onPress={() => setFormVisible(true)}
        >
          <Text style={styles.btnFormText}>Registrarse en una Carrera</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={cerrarModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{carreraSeleccionada?.nombre}</Text>
            <Text style={styles.modalText}>{carreraSeleccionada?.descripcion}</Text>
            <TouchableOpacity style={styles.closeBtn} onPress={cerrarModal}>
              <Text style={styles.closeBtnText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {formVisible && <Formulario modalVisible={formVisible} setModalVisible={setFormVisible} carreras={carreras} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 60,
    justifyContent: 'flex-start',
    textAlign: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 12,
    color: '#0f172a',
    textAlign: 'center',
  },
  item: {
    backgroundColor: '#3d0066',
    padding: 14,
    marginBottom: 5,
    borderRadius: 10,
  },
  itemText: {
    color: '#ffcc00',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '600',
  },
  btnForm: {
    backgroundColor: '#ffcc00',
    padding: 14,
    marginVertical: 15,
    borderRadius: 10,
  },
  btnFormText: {
    color: '#3d0066',
    fontWeight: '700',
    textAlign: 'center',
  },
  requisitosContainer: {
    backgroundColor: '#ffcc00',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  reqText: {
    fontSize: 14,
    color: '#3d0066',
    marginBottom: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 10,
    textAlign: 'center',
  },
  modalText: {
    fontSize: 16,
    color: '#334155',
    marginBottom: 20,
    textAlign: 'center',
  },
  closeBtn: {
    backgroundColor: '#3d0066',
    padding: 10,
    borderRadius: 8,
  },
  closeBtnText: {
    color: '#ffcc00',
    fontWeight: '700',
    textAlign: 'center',
  },
});
