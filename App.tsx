import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

import { useEffect, useState } from 'react';
import { initDatabase } from './src/db/database';

import { createEnvelope, listEnvelopes, getBalance, type Envelope } from './src/db/envelopes';

export default function App() {
  const [envelopes, setEnvelopes] = useState<Envelope[]>([]);
  const [name, setName] = useState('');
  useEffect(() => {
    initDatabase();

    // reset database for testing purposes
    // initDatabase().execSync("DELETE FROM envelopes WHERE name = 'Test';");

    //  test for envelopes' functions
    // const testEnvelopeId = createEnvelope('Test');
    // // console.log(testEnvelopeId);
    // console.log(listEnvelopes());
    // console.log(getBalance(testEnvelopeId));

    const rows = listEnvelopes()
    setEnvelopes(rows);

  }, []);
  function handleAdd() {
    const trimmed = name.trim();
    if (trimmed === '') {
      return;
    }
    createEnvelope(trimmed);
    setName('');
    setEnvelopes(listEnvelopes());
  }
  return (
    <View style={styles.container}>
      <Text>Envelopes</Text>
      <TextInput
      placeholder='Envelope name'
      value = {name}
      onChangeText={setName}    
      />
      <Button title='Add' onPress={handleAdd} />
      {envelopes.length === 0 ? (
        <Text>No envelopes yet</Text>
      ) : (
        envelopes.map((item) => (
          <Text key={String(item.id)}>{item.name}</Text>
        ))
      )}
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

