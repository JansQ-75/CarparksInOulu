import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Header = () => {
  return (
    <View style={styles.headerContainer}>
        <Text style={styles.header}>Oulun pysäköintitalot</Text>
        <Text style={styles.guide}>Valitse pysäköintitalo listasta:</Text>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
    headerContainer: {
    alignSelf: 'flex-start',
    width: '100%',
    paddingLeft: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingTop: 50,
    paddingBottom: 16,
    textAlign: 'center'
  },
  guide: {
    fontSize: 16,
    fontWeight: 'semibold',
    paddingBottom: 16,
  },
})