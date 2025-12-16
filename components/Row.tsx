import { View, Text, Image, StyleSheet, Pressable } from "react-native";
import React from "react";

export type RowProps = {
    carParkId: string
    name: string
    onPress: () => void
}

const Row = ({ carParkId, name, onPress }: RowProps) => (
    <Pressable onPress={onPress}>
        <View style={styles.row}>
            <View>
                <Text style={styles.title}>{name}</Text>
            </View>
            <View style={styles.textContainer}>
                <Text style={styles.text}>Id: {carParkId}</Text>
            </View>
        </View>
    </Pressable>
)

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#36bfe9ff',
        elevation: 2,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        justifyContent: 'space-between'
    },

    textContainer: {

    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 4,
        marginLeft: 16
    },
    text: {
        fontSize: 14,
        color: '#555',
        marginRight: 16
    }
})

export default Row;