
import React, {useState} from 'react';
import {
  StatusBar,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import AddNoteScreen from './src/screens/AddNoteScreen';
import EditNoteScreen from './src/screens/EditNoteScreen';

function App() {
  const [screen, setScreen] = useState('add');

  const [testNote, setTestNote] = useState({
    noteId: 1,
    title: 'Study React Native',
    content: 'Complete Add and Edit Note screens.',
    category: 'Training',
    status: 'Active',
  });

  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={styles.container}
        edges={['top', 'bottom']}>

        <StatusBar
          barStyle="dark-content"
          backgroundColor="#F4F7FC"
        />

        <View style={styles.tabs}>
          <TouchableOpacity
            style={[
              styles.tab,
              screen === 'add' && styles.activeTab,
            ]}
            onPress={() => setScreen('add')}>
            <Text
              style={[
                styles.tabText,
                screen === 'add' && styles.activeText,
              ]}>
              Add Note
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tab,
              screen === 'edit' && styles.activeTab,
            ]}
            onPress={() => setScreen('edit')}>
            <Text
              style={[
                styles.tabText,
                screen === 'edit' && styles.activeText,
              ]}>
              Edit Note
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{flex: 1}}>
          {screen === 'add' ? (
            <AddNoteScreen
              onSave={async (note: any) => {
                console.log('Test note:', note);

                setTestNote({
                  ...note,
                  noteId: 1,
                });
              }}
            />
          ) : (
            <EditNoteScreen
              note={testNote}
              onUpdate={async (id: number, data: any) => {
                console.log('Updated note:', id, data);

                setTestNote({
                  ...data,
                  noteId: id,
                });
              }}
            />
          )}
        </View>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FC',
  },
  tabs: {
    flexDirection: 'row',
    padding: 12,
    gap: 10,
  },
  tab: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#D7E1EE',
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#1769C2',
  },
  tabText: {
    color: '#153B68',
    fontWeight: 'bold',
  },
  activeText: {
    color: '#FFFFFF',
  },
});

export default App;

