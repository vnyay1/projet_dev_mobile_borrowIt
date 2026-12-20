import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import { colors } from '../../constants/theme';

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🤝</Text>
      <Text style={styles.title}>BorrowIt</Text>
      <Text style={styles.subtitle}>Prêtez et empruntez des objets au sein de votre établissement.</Text>
      <Button title="Se connecter" onPress={() => navigation.navigate('Login')} />
      <Button title="Créer un compte" variant="outline" onPress={() => navigation.navigate('Register')} style={{ marginTop: 12 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24, justifyContent: 'center' },
  logo: { fontSize: 64, textAlign: 'center' },
  title: { fontSize: 36, fontWeight: '800', textAlign: 'center', color: colors.primary },
  subtitle: { textAlign: 'center', color: colors.muted, marginVertical: 16, fontSize: 16 },
});