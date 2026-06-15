import React from 'react';
import { StyleSheet, View } from 'react-native';

import SliderExemplo from './src/components/SliderExemplo';

export default function App() {
  return (
    <View style={styles.container}>      
      <SliderExemplo />      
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
