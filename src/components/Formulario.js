import {
  Text,
  Modal,
  SafeAreaView,
  StyleSheet,
  View,
  TextInput,
  Pressable,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
} from "react-native";
import React, { useState } from "react";

export default function Formulario({ setModalVisible }) {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [celular, setCelular] = useState("");
  const [carrera, setCarrera] = useState("");

  const enviarFormulario = () => {
    if (!nombre || !correo || !celular || !carrera) {
      alert("Por favor completa todos los campos");
      return;
    }
    alert(`Gracias ${nombre}, tu registro para ${carrera} ha sido recibido.`);
    setNombre("");
    setCorreo("");
    setCelular("");
    setCarrera("");
    setModalVisible(false);
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={true}
      onRequestClose={() => setModalVisible(false)}
    >
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={styles.modalOverlay}>
          <SafeAreaView style={styles.container}>
            <ScrollView>
              <Text style={styles.titulo}>
                Registro a <Text style={styles.tituloBold}>Admisiones</Text>
              </Text>

              <View style={styles.field}>
                <Text style={styles.label}>Nombre Completo</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Nombre"
                  value={nombre}
                  onChangeText={setNombre}
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Correo</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Email"
                  keyboardType="email-address"
                  value={correo}
                  onChangeText={setCorreo}
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Celular</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Celular"
                  keyboardType="phone-pad"
                  value={celular}
                  onChangeText={setCelular}
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Carrera de Interés</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Carrera"
                  value={carrera}
                  onChangeText={setCarrera}
                />
              </View>

              <Pressable style={styles.btnCerrar} onPress={enviarFormulario}>
                <Text style={styles.btnTextCerrar}>Enviar Registro</Text>
              </Pressable>

              <Pressable
                style={[styles.btnCerrar, { backgroundColor: "#4A21A1" }]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.btnTextCerrar}>Cerrar</Text>
              </Pressable>
            </ScrollView>
          </SafeAreaView>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },
  container: {
    padding: 20,
    backgroundColor: "#6D28D9",
    borderRadius: 10,
    maxHeight: "90%",
  },
  titulo: {
    textAlign: "center",
    fontSize: 28,
    fontWeight: "600",
    color: "#FFF",
    marginBottom: 20,
  },
  tituloBold: {
    fontWeight: "900",
    color: "#FFF",
  },
  field: {
    marginTop: 15,
  },
  label: {
    color: "#eeff00ff",
    marginBottom: 8,
    fontSize: 18,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
  },
  btnCerrar: {
    backgroundColor: "#FFD700",
    padding: 15,
    marginTop: 20,
    borderRadius: 10,
  },
  btnTextCerrar: {
    textAlign: "center",
    color: "#3d0066",
    fontSize: 18,
    fontWeight: "700",
    textTransform: "uppercase",
  },
});
