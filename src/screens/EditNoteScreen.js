
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';

export default function EditNoteScreen({
  navigation,
  route,
  note: noteProp,
  onUpdate,
}) {
  const note = route?.params?.note ?? noteProp;

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('Active');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setTitle(note?.title ?? '');
    setContent(note?.content ?? '');
    setCategory(note?.category ?? '');
    setStatus(note?.status === 'Completed' ? 'Completed' : 'Active');
  }, [note]);

  const handleUpdate = async () => {
    if (!note) {
      Alert.alert('Error', 'No note was selected for editing.');
      return;
    }

    const noteId = note.noteId ?? note.note_id ?? note.id;

    if (noteId == null) {
      Alert.alert('Error', 'The selected note has no ID.');
      return;
    }

    if (!title.trim() || !content.trim()) {
      Alert.alert('Validation Error', 'Title and content are required.');
      return;
    }

    if (
      title.length > 150 ||
      content.length > 1000 ||
      category.length > 50 ||
      status.length > 20
    ) {
      Alert.alert(
        'Validation Error',
        'One or more fields exceed the allowed length.'
      );
      return;
    }

    if (typeof onUpdate !== 'function') {
      Alert.alert('Not Connected', 'The update API is not connected yet.');
      return;
    }

    setLoading(true);

    try {
      await onUpdate(noteId, {
        title: title.trim(),
        content: content.trim(),
        category: category.trim(),
        status,
      });

      Alert.alert('Success', 'Note updated successfully.', [
        {
          text: 'OK',
          onPress: () => navigation?.goBack?.(),
        },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Could not update the note. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Edit Note</Text>
      <Text style={styles.subtitle}>
        Update your note information.
      </Text>

      <Text style={styles.label}>Title *</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter note title"
        value={title}
        onChangeText={setTitle}
        maxLength={150}
      />

      <Text style={styles.label}>Content *</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Write your note here..."
        value={content}
        onChangeText={setContent}
        multiline
        textAlignVertical="top"
        maxLength={1000}
      />

      <Text style={styles.label}>Category</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Personal, Study, Work"
        value={category}
        onChangeText={setCategory}
        maxLength={50}
      />

      <Text style={styles.label}>Status</Text>
      <View style={styles.statusRow}>
        {['Active', 'Completed'].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.statusButton,
              status === item && styles.statusSelected,
            ]}
            onPress={() => setStatus(item)}
          >
            <Text
              style={[
                styles.statusText,
                status === item && styles.statusSelectedText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.saveButton, loading && styles.disabled]}
        onPress={handleUpdate}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.saveText}>Update Note</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: '#F4F7FC',
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#153B68',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 15,
    color: '#6B7C93',
    marginTop: 8,
    marginBottom: 28,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#183B63',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D7E1EE',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 20,
    color: '#172B4D',
  },
  textArea: {
    height: 150,
  },
  statusRow: {
    flexDirection: 'row',
    marginBottom: 30,
    gap: 12,
  },
  statusButton: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D7E1EE',
    alignItems: 'center',
  },
  statusSelected: {
    backgroundColor: '#1769C2',
    borderColor: '#1769C2',
  },
  statusText: {
    fontWeight: '600',
    color: '#1769C2',
  },
  statusSelectedText: {
    color: '#FFFFFF',
  },
  saveButton: {
    backgroundColor: '#1769C2',
    padding: 17,
    borderRadius: 10,
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.6,
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 17,
  },
});
