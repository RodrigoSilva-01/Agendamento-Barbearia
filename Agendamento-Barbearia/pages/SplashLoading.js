import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet, Image } from 'react-native';


export default function LoadingScreen({ navigation }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
      navigation.replace("Usuario");
    }, 5000);
  }, []);

  return (
        

    <View style={styles.container}>

        <Image 
            source={require("../assets/logo.png")} 
            style={styles.logo}
        />

      {loading && <ActivityIndicator size="large" color="#1a1b1c" />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fffedf',
  },

  logo: {
  width: 300,
  height: 300,
  marginBottom: 30,
},

  text: {
    fontSize: 28,
  },
});