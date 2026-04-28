import React, {useState} from 'react';
import {Button, StyleSheet, Text, View} from 'react-native';


export default function Btn() {
    return (
        <View style={styles.button}>
            <Button 
                title="Agendar"
                onPress={() => alert("Agendamento realizado com sucesso!")}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#1a1b1c",
    },
});