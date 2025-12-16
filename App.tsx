import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, ActivityIndicator } from 'react-native';
import Header from './components/Header';
import Row from './components/Row';
import SelectedCarpark from './components/SelectedCarpark';
import { useFetchCarparks } from './hooks/useFetchCarparks';
import { useState } from 'react';
import { Carpark } from './types/CarparkTypes';


export default function App() {
  const { carparks, loading, error } = useFetchCarparks()
  const [selectedCarpark, setSelectedCarpark] = useState<Carpark | null>(null)

  return (
    <View style={styles.container}>

      {error ? (
      <View style={styles.centered}>
        <Text style={{ color: 'red' }}>Error: {(error as any)?.message ??
        String(error)}</Text>
      </View>
      ) : null
      }

      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <>
          <Header/>
          <ScrollView style={styles.scroll} showsVerticalScrollIndicator={true}>
            {
              carparks.map((item) => (
                <Row key={item.carParkId} name={item.name} carParkId={item.carParkId} onPress={() => setSelectedCarpark(item)} />
              ))
            }
          </ScrollView>
          <SelectedCarpark selectedCarpark={selectedCarpark} />
        </>
      )}

      <StatusBar style="auto" />
    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#c7dfe4ff',
    alignItems: 'center',
    width: '100%'
  },
  centered: {
flex: 1,
alignItems: 'center',
justifyContent: 'center',
padding: 12,
},
  scroll: {
    flex: 0.5,
    width: '100%',
    backgroundColor: '#c7dfe4ff',
  },
});
