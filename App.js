import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Photo principale */}
        <Image
          source={require('./assets/react.jpg')} // ton image locale (mets ta photo ici)
          style={styles.avatar}
        />

        {/* Informations utilisateur */}
        <Text style={styles.name}>Guerouani Ilias</Text>
        <Text style={styles.info}>Étudiant en Ingénierie Logicielle - DevOps</Text>
        <View style={styles.line} />
        <Text style={styles.detail}>ID : 2025-011</Text>
        <Text style={styles.detail}>Email : guerouaniilias@gmail.com</Text>
        <Text style={styles.detail}>École : EMSI Casablanca</Text>
        <Text style={styles.detail}>Adresse : Bouskoura, Maysane</Text>
        <Text style={styles.detail}>Téléphone : 06 20 67 12 67</Text>
        <Text style={styles.detail}>Date de naissance : 27/11/2001</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef3f8',
    alignItems: 'center',
    justifyContent: 'center',
  },

  card: {
    backgroundColor: '#fff',
    width: '85%',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 15,
    resizeMode: 'cover',
  },

  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a1a1a',
  },

  info: {
    fontSize: 16,
    color: '#007AFF',
    marginBottom: 10,
  },

  line: {
    width: '80%',
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 10,
  },

  detail: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
    textAlign: 'center',
  },
});
