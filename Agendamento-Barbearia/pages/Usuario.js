import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";


export default function Usuario() {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("LoginBarbeiro")}>
        <Text style={styles.texto}>Barbeiro</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Home")}>
        <Text style={styles.texto}>Cliente</Text>
      </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

    button: {
    backgroundColor: "#1a1b1c",
    borderRadius: 12,
    width: 350,
    height: 70,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonsContainer: {
    gap:40,
  },
    texto: {
    color: "#fdfdfd",
    fontSize: 18,
    fontWeight: "bold",
  },

});