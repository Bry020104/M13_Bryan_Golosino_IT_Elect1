import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import ColorChangeApp from './Activity5/ColorChangeApp';
import CounterApp from './Activity5/CounterApp';

export default function App() {
  return (
    <View style={styles.container}>

    <CounterApp/>
    <ColorChangeApp/>
 

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
  },
});
