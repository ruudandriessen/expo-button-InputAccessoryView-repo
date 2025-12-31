import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, InputAccessoryView } from 'react-native';
import { Button, Host } from '@expo/ui/swift-ui'

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
      <TextInput inputAccessoryViewID="accessory" placeholder="Type something" />
      <InputAccessoryView nativeId="accessory">
        <Host>
          <Button variant='glass'>Oh no</Button>
        </Host>
      </InputAccessoryView>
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
