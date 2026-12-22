import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import { useEffect } from 'react';
import { initDatabase } from './src/db/database';

import { createEnvelope, listEnvelopes, getBalance } from './src/db/envelopes';

export default function App() {
  useEffect(() => {
    initDatabase();

    // reset database for testing purposes
    // initDatabase().execSync("DELETE FROM envelopes WHERE name = 'Test';");

    //  test for envelopes' functions
    // const testEnvelopeId = createEnvelope('Test');
    // // console.log(testEnvelopeId);
    // console.log(listEnvelopes());
    // console.log(getBalance(testEnvelopeId));
  }, []);
  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

