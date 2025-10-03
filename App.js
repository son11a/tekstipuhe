import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';
import * as Speech from 'expo-speech';
import { useState } from 'react';
import SegmentedControl from '@react-native-segmented-control/segmented-control';
export default function App() {

  const [text, setText] = useState("");
const [selectedLangIndex, setSelectedLangIndex] = useState(0);

const languageOptions = ['English', 'Finnish', 'Swedish'];


  const languageCodes = ['en-US',
    'fi-FI',
    'sv-SE',]
    
 

 const speak = () => {
     const selectedLanguage = languageCodes[selectedLangIndex];
    Speech.speak(text, { language: selectedLanguage });
  };

  return (
    <View style={styles.container}>
      <SegmentedControl
        values={languageOptions}
        selectedIndex={selectedLangIndex}
        onChange={(event) => {
          setSelectedLangIndex(event.nativeEvent.selectedSegmentIndex);
        }}
        style={styles.segmentedControl}
      />
      
      <TextInput
  placeholder='Type something here...'
  onChangeText={text => setText(text)} 
  value={text} 
/>


      <Button title="Say it" onPress={speak} />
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
  segmentedControl: {
    width: '80%',
    marginTop: 10,
  },
});
