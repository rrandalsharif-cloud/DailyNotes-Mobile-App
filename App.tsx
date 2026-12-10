import React, {useEffect, useState} from 'react';
import {
  StatusBar,
  View,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import NotesListScreen from './src/screens/NotesListScreen';
import NoteDetailsScreen from './src/screens/NoteDetailsScreen';
import AddNoteScreen from './src/screens/AddNoteScreen';
import EditNoteScreen from './src/screens/EditNoteScreen';

import {
  getAllNotes,
  getNoteById,
  addNote,
  updateNote,
  deleteNote,
} from './src/api/notesApi';

const Stack = createNativeStackNavigator();

type Note = {
  noteId: number;
  title: string;
  content: string;
  category?: string;
  status?: string;
  createdDate?: string;
};

type NoteData = Omit<Note, 'noteId' | 'createdDate'>;

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadNotes = async () => {
    try {
      setLoading(true);
      setError(false);

      const data = await getAllNotes();
      setNotes(data);
    } catch (err) {
      console.log('Load notes error:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const refreshNotes = async () => {
    try {
      const data = await getAllNotes();
      setNotes(data);
    } catch (err) {
      console.log('Refresh error:', err);
      Alert.alert(
        'Connection Error',
        'Could not refresh notes. Please reload the app.',
      );
    }
  };

  const handleAdd = async (data: NoteData) => {
    await addNote(data);
    await refreshNotes();
  };

  const handleUpdate = async (id: number, data: NoteData) => {
    await updateNote(id, data);

    setNotes(previous =>
      previous.map(note =>
        note.noteId === id ? {...note, ...data} : note,
      ),
    );

    await refreshNotes();
  };

  const handleDelete = async (id: number) => {
    await deleteNote(id);

    setNotes(previous =>
      previous.filter(note => note.noteId !== id),
    );

    await refreshNotes();
  };

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F4F7FC"
      />

      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Notes"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#FFFFFF',
            },
            headerTintColor: '#153B68',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            contentStyle: {
              backgroundColor: '#F4F7FC',
            },
          }}>

          <Stack.Screen
            name="Notes"
            options={{title: 'Daily Notes'}}>
            {props =>
              loading ? (
                <View style={styles.center}>
                  <ActivityIndicator
                    size="large"
                    color="#1769C2"
                  />
                  <Text style={styles.message}>
                    Loading notes...
                  </Text>
                </View>
              ) : error ? (
                <View style={styles.center}>
                  <Text style={styles.message}>
                    Could not connect to the server.
                  </Text>

                  <TouchableOpacity
                    style={styles.retryButton}
                    onPress={loadNotes}>
                    <Text style={styles.retryText}>
                      Try Again
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <NotesListScreen
                  {...props}
                  notes={notes}
                  navigation={{
                    ...props.navigation,
                    navigate: async (
                      screen: string,
                      params?: any,
                    ) => {
                      if (screen === 'Details') {
                        try {
                          const selectedNote =
                            await getNoteById(params.noteId);

                          setNotes(previous =>
                            previous.map(note =>
                              note.noteId === selectedNote.noteId
                                ? selectedNote
                                : note,
                            ),
                          );

                          props.navigation.navigate(
                            'Details',
                            params,
                          );
                        } catch (err) {
                          Alert.alert(
                            'Error',
                            'Could not load note details.',
                          );
                        }
                      } else {
                        props.navigation.navigate(
                          screen,
                          params,
                        );
                      }
                    },
                  }}
                />
              )
            }
          </Stack.Screen>

          <Stack.Screen
            name="Add"
            options={{title: 'Add Note'}}>
            {props => (
              <AddNoteScreen
                {...props}
                onSave={handleAdd}
              />
            )}
          </Stack.Screen>

          <Stack.Screen
            name="Details"
            options={{title: 'Note Details'}}>
            {props => (
              <NoteDetailsScreen
                {...props}
                notes={notes}
                onDelete={handleDelete}
              />
            )}
          </Stack.Screen>

          <Stack.Screen
            name="Edit"
            options={{title: 'Edit Note'}}>
            {props => (
              <EditNoteScreen
                {...props}
                note={props.route.params?.note}
                onUpdate={handleUpdate}
              />
            )}
          </Stack.Screen>

        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F4F7FC',
  },
  message: {
    fontSize: 16,
    color: '#6B7C93',
    marginTop: 15,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#1769C2',
    paddingHorizontal: 30,
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 20,
  },
  retryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default App;

