import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput, Alert } from "react-native";

export default function Barbeiro() {
  const [agendamentos, setAgendamentos] = useState([]);
  const [dataFiltro, setDataFiltro] = useState("");

  const API = "http://192.168.15.5:3000/api";

  const buscarAgendamentos = async () => {
    try {
      const url = dataFiltro
        ? `${API}/agendamentos?data=${dataFiltro}`
        : `${API}/agendamentos`;

      const response = await fetch(url);
      const data = await response.json();

      setAgendamentos(data);
    } catch (error) {
      console.log(error);
    }
  };

  const cancelar = async (id) => {
    Alert.alert("Cancelar", "Deseja cancelar este agendamento?", [
      { text: "Não" },
      {
        text: "Sim",
        onPress: async () => {
          try {
            await fetch(`${API}/agendamentos/${id}`, {
              method: "DELETE"
            });

            buscarAgendamentos();
          } catch (error) {
            Alert.alert("Erro ao cancelar");
          }
        }
      }
    ]);
  };

  useEffect(() => {
    buscarAgendamentos();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Agenda do Barbeiro</Text>

      {/* Filtro por data */}
      <TextInput
        style={styles.input}
        placeholder="Filtrar por data (YYYY-MM-DD)"
        value={dataFiltro}
        onChangeText={setDataFiltro}
      />

      <TouchableOpacity style={styles.botao} onPress={buscarAgendamentos}>
        <Text style={styles.textoBotao}>Filtrar</Text>
      </TouchableOpacity>

      <FlatList
        data={agendamentos}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={
          <Text style={{ textAlign: "center" }}>
            Nenhum agendamento encontrado
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>{item.cliente}</Text>
            <Text>Serviço: {item.servico}</Text>
            <Text>Data: {item.data}</Text>
            <Text>Hora: {item.hora?.slice(0,5)}</Text>

            <TouchableOpacity
              style={styles.cancelar}
              onPress={() => cancelar(item.id)}
            >
              <Text style={{ color: "#fff" }}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5"
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10
  },
  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: "#fff"
  },
  botao: {
    backgroundColor: "#1a1b1c",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10
  },
  textoBotao: {
    color: "#fff"
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 3
  },
  nome: {
    fontSize: 18,
    fontWeight: "bold"
  },
  cancelar: {
    marginTop: 10,
    backgroundColor: "red",
    padding: 10,
    borderRadius: 5,
    alignItems: "center"
  }
});