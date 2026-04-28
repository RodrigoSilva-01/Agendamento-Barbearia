import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Image, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";

export default function LoginBarbeiro() {
  const navigation = useNavigation();

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    const fazerLogin = async () => {
    try {
      const response = await fetch("http://192.168.15.5:3000/api/loginBarbeiro", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email,
          senha: senha
        })
      });

      const data = await response.json();

      if (response.ok) {
        navigation.navigate("Barbeiro");
      } else {
        Alert.alert("Erro", data.mensagem);
      }

    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível conectar ao servidor");
    }
  };

  return (
    <View style={styles.container}>

        <View>
                <Image
                  source={require("../assets/logo.png")}
                  style={{ width: 200, height: 200, alignSelf: "center", marginBottom: 20 }}
                />
              </View>

        <View>
        <Text style={styles.text}>Faça login para acessar sua agenda.</Text>
        </View>

        <View style={styles.form}>
            <Text style={styles.TextInput}>Email:</Text>
            <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail}  />

            <Text style={styles.TextInput}>Senha:</Text>
            <TextInput placeholder="Senha" style={styles.input} secureTextEntry value={senha} onChangeText={setSenha} />
        </View>

      <View>
        <TouchableOpacity style={styles.button} onPress={fazerLogin}>
            <Text style={styles.texto}>Entrar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
    button: {
    backgroundColor: "#1a1b1c",
    borderRadius: 12,
    width: 300,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
  },
    texto: {
    color: "#fdfdfd",
    fontSize: 18,
    fontWeight: "bold",
  },

    text: {
    color: "#000000",
    fontWeight: "bold",
    fontSize: 20,
  },

  form: {
    marginTop: 30,
    marginBottom: 50,
    padding: 20,
    paddingTop: 40,
    paddingBottom: 40,

    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#474747",
    backgroundColor: "#ececec",
    justifyContent: "center",
    alignItems: "center",
  },

    TextInput: {
    alignSelf: "flex-start",
    marginLeft: 10,
    marginBottom: 5,
    fontSize: 16,
    fontWeight: "bold",
  },

    input: {
    borderWidth: 1,
    padding: 10,
    marginVertical: 10,
    width: 350,
    height: 50,
    backgroundColor: "#fff",
    borderColor: "#ccc",
    borderRadius: 8,
  },
});