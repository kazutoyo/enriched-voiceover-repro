import { StyleSheet, Text, TextInput, View } from 'react-native';
import { EnrichedTextInput } from 'react-native-enriched-html';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>EnrichedTextInput</Text>
      <EnrichedTextInput
        testID="enriched-input"
        accessibilityLabel="Enriched message"
        style={styles.input}
      />
      <Text>TextInput (multiline)</Text>
      <TextInput
        multiline
        testID="core-input"
        accessibilityLabel="Core message"
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 100, gap: 12 },
  input: { height: 100, borderWidth: 1, borderColor: 'gray', fontSize: 18 },
});
