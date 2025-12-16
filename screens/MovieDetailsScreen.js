import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Button,
  Alert,
  ActivityIndicator,
  ScrollView,
  Platform,
} from 'react-native';

const API_BASE = 'https://crud-api-deployment.onrender.com/api/v1';

export default function MovieDetailsScreen({ route, navigation }) {
  const { movieId } = route.params;
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [title, setTitle] = useState('');
  const [director, setDirector] = useState('');
  const [year, setYear] = useState('');

  useEffect(() => {
    getMovie();
  }, [movieId]);

  const getMovie = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/movies/${movieId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setMovie(data);
      setTitle(data.title);
      setDirector(data.director);
      setYear(data.year.toString());
    } catch (error) {
      setError(error.message || 'Unexpected Error');
      Alert.alert('Error', 'Failed to load movie: ' + error.message);
    } finally {
      setLoading(false);
    }
  }, [movieId]);

  const updateMovie = async () => {
    if (!title || !director || !year) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/movies/${movieId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title.trim(),
          director: director.trim(),
          year: Number(year),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setMovie(data);
      Alert.alert('Success', 'Movie updated!');
    } catch (error) {
      setError(error.message || 'Unexpected Error');
      Alert.alert('Error', 'Failed to update movie: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const deleteMovie = async () => {
    // For web compatibility, use confirm instead of Alert
    if (Platform.OS === 'web') {
      if (!window.confirm('Are you sure you want to delete this movie?')) {
        return;
      }
    } else {
      Alert.alert(
        'Delete Movie',
        'Are you sure you want to delete this movie?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: performDelete,
          },
        ]
      );
      return;
    }
    
    performDelete();
  };

  const performDelete = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/movies/${movieId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Try to parse response, but don't fail if empty
      try {
        await response.json();
      } catch (e) {
        // Response might be empty, that's OK
      }

      if (Platform.OS === 'web') {
        window.alert('Movie deleted!');
      } else {
        Alert.alert('Success', 'Movie deleted!');
      }
      navigation.navigate('MoviesList');
    } catch (error) {
      setError(error.message || 'Unexpected Error');
      if (Platform.OS === 'web') {
        window.alert('Error: Failed to delete movie: ' + error.message);
      } else {
        Alert.alert('Error', 'Failed to delete movie: ' + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading && !movie) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Movie Details</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="Movie title"
        />

        <Text style={styles.label}>Director</Text>
        <TextInput
          style={styles.input}
          value={director}
          onChangeText={setDirector}
          placeholder="Director name"
        />

        <Text style={styles.label}>Year</Text>
        <TextInput
          style={styles.input}
          value={year}
          onChangeText={setYear}
          placeholder="Release year"
          keyboardType="numeric"
        />

        <View style={styles.buttonContainer}>
          <Button
            title={loading ? "Updating..." : "Update Movie"}
            onPress={updateMovie}
            disabled={loading}
            color="#007bff"
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Delete Movie"
            onPress={deleteMovie}
            disabled={loading}
            color="#dc3545"
          />
        </View>

        {error && <Text style={styles.error}>{error}</Text>}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#2c3e50',
    padding: 20,
    paddingTop: 50,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  content: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 12,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  buttonContainer: {
    marginTop: 15,
    marginBottom: 10,
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginTop: 10,
  },
});

