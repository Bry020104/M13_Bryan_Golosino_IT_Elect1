import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import CommentApp from './Activity5/MidAct1/CommentApp';
import CounterApp from './Activity5/CounterApp';

export default function App() {
  return (
    <View style={styles.container}>


      <CommentApp/>
      <CounterApp/>
 

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
  },
});
