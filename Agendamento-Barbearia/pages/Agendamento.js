import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, FlatList, TextInput, StyleSheet, Alert, Image, Button } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function Agendamento({ route }) {
  const { servico } = route.params;

  const [cliente, setCliente] = useState("");

  const [date, setDate] = useState(new Date());
  const [show, setShow] = useState(false);

  const [time, setTime] = useState(new Date());
  const [showTime, setShowTime] = useState(false);


  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShow(false);
    setDate(currentDate);
    setData(currentDate.toISOString().split("T")[0]);
  }

  const onChangeTime = (event, selectedTime) => {
    const currentTime = selectedTime || time;
    setShowTime(false);
    setTime(currentTime);
  }


  // Buscar horários disponíveis
  const buscarHorarios = async () => {
    if (!data) {
      Alert.alert("Informe uma data");
      return;
    }

    try {
      const response = await fetch(`${API}/horarios/${data}`);
      const result = await response.json();
      setTime(result);
      console.log("HORARIOS:", result);
    } catch (error) {
      Alert.alert("Erro ao buscar horários");
      console.log(error);
    }
  };

  // Fazer agendamento
  const agendar = async () => {
  }

  

  return (
    <View style={styles.container}>

      <View>
        <Image
          source={require("../assets/logo.png")}
          style={{ width: 200, height: 200, alignSelf: "center", marginBottom: 20 }}
        />
      </View>
      
      <View style={styles.caixaTexto}>

        <Text>
       escolha o melhor dia:
      </Text>

      <TouchableOpacity onPress={() => setShow(true)} style={styles.input}>
        <Text>{date.toLocaleDateString()}</Text>
      </TouchableOpacity>

      {show && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={onChange}
        />
      )}

      <Text>
       escolha o melhor horário:
      </Text>

     <TouchableOpacity onPress={() => setShowTime(true)} style={styles.input}>
        <Text>{time.toLocaleTimeString()}</Text>
      </TouchableOpacity>

      {showTime && (
        <DateTimePicker
          value={time}
          mode="time"
          display="default"
          onChange={onChangeTime}
        />
      )}

      <Text>
        Digite seu nome:
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Seu nome"
        value={cliente}
        onChangeText={setCliente}
      />
      </View>
      
      <Text style={styles.titulo}>serviço selecionado:</Text>
      <Text style={styles.tituloServico}>{servico}</Text>

      <View style={styles.divider} />


      <TouchableOpacity
  style={styles.botao}
  onPress={agendar}>
  <Text style={styles.textoBotao}>
    Confirmar Agendamento
  </Text>
</TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
  titulo: {
    fontSize: 16,
    fontWeight: "semi-bold",
    color: "#00000070",
  },
  tituloServico: {
    fontSize: 20,
    fontWeight: "bold",
  },

  divider: {
    height: 1,
    width: "100% auto",
    backgroundColor: "#1a1b1c",
    marginVertical: 12,
  },

  input: {
    borderWidth: 1,
    padding: 10,
    marginVertical: 10,
    borderRadius: 10,
    marginBottom: 30,
    
  },
  botao: {
    backgroundColor: "#1a1b1c",
    padding: 12,
    borderRadius: 10,
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 40
  },
  textoBotao: {
    color: "#fdfdfd"
  },
  horario: {
    padding: 10,
    borderWidth: 1,
    marginVertical: 5,
    borderRadius: 5
  },
  horarioSelecionado: {
    backgroundColor: "#cce5ff"
  },

  caixaTexto: {
    flex: 1,
    justifyContent: "center",
  }
});
