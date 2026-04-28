import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Agendamento from "./Agendamento";
import { useNavigation } from "@react-navigation/native";
import Btn from "../components/Button";

export default function Home() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.text}>Tela principal</Text>
      </View>

        <View style={styles.buttonsContainer}>
          
          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Agendamento", { servico: "Cabelo" })}>
            <Text style={styles.texto}>Cabelo</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Agendamento", { servico: "Barba" })}>
            <Text style={styles.texto}>Barba</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Agendamento", { servico: "Cabelo e Barba" })}>
            <Text style={styles.texto}>Cabelo e Barba</Text>
          </TouchableOpacity>
        </View>
        
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    marginTop: 50,
    marginRight: 40,
    marginLeft: 40,
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
  },

  buttonsContainer: {
    flex: 1,
     justifyContent: "center",
     alignItems: "center",
      gap: 50,
  },

  button: {
    backgroundColor: "#1a1b1c",
    borderRadius: 12,
    width: 350,
    height: 70,
    justifyContent: "center",
    alignItems: "center",
  },

  texto: {
    color: "#fefaef",
    fontSize: 20,
    fontWeight: "bold",
  },


});


