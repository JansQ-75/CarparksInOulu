import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Carpark } from '../types/CarparkTypes'

const SelectedCarpark = ({ selectedCarpark }: { selectedCarpark: Carpark | null }) => {
    return (
        <View style={styles.container}>
            {selectedCarpark ? (
                <>
                    <Text style={styles.header}>Valitun parkkitalon tiedot</Text>
                    <View>
                        <Text style={styles.text}>Parkkitalo: {selectedCarpark.name}</Text>
                        <Text style={styles.text}>Tilaa vapaana: {selectedCarpark.spacesAvailable ?? 'Ei tiedossa'}</Text>
                        <Text style={styles.text}>Maksimikapasiteetti: {selectedCarpark.maxCapacity ?? 'Ei tiedossa'}</Text>
                    </View>
                </>
            ) : (
                <Text style={styles.header}>Valitse parkkitalo ylhäältä</Text>
            )}
        </View>
    )
}

export default SelectedCarpark

const styles = StyleSheet.create({
    container: {
        flex: 0.6,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 50,
        backgroundColor: '#c7dfe4ff'
    },
    header: {
        fontSize: 20,
        fontWeight: 'bold',
        paddingBottom: 24,
    },
    text: {
        fontSize: 18,
        paddingBottom: 8,
    }
})