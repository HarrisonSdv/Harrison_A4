import { StyleSheet, Text, View, Button, Alert } from "react-native";
import { useState, useEffect } from "react";
import { collection, addDoc, deleteDoc, doc, getDocs, query, where } from "firebase/firestore";
import { FirebaseDB } from "../config/FirebaseConfig";

const EventDetail = ({ route }) => {
  // Get the book data from the route params
  const { event } = route.params || {};
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check if the event is in favorites
  useEffect(() => {
    const checkIfFavorite = async () => {
      try {
        const favsRef = collection(FirebaseDB, "FavEventDB");
        const favsSnapshot = await getDocs(favsRef);
        const isFavorited = favsSnapshot.docs.some(doc => doc.data().id === event.id);
        setIsFavorite(isFavorited);
      } catch (error) {
        console.error("Error checking favorite status:", error);
        Alert.alert("Error", "Could not check favorite status");
      } finally {
        setLoading(false);
      }
    };

    checkIfFavorite();
  }, [event.id]);

  // Toggle favorite status
  const toggleFavorite = async () => {
    try {
      setLoading(true);
      const favsRef = collection(FirebaseDB, "FavEventDB");
      
      if (isFavorite) {
        // Remove from favorites
        const favsSnapshot = await getDocs(favsRef);
        const favToDelete = favsSnapshot.docs.find(doc => doc.data().id === event.id);
        if (favToDelete) {
          await deleteDoc(doc(FirebaseDB, "FavEventDB", favToDelete.id));
        }
        setIsFavorite(false);
        Alert.alert("Success", "Removed from favorites!");
      } else {
        // Add to favorites
        await addDoc(favsRef, {
          ...event,
          id: event.id,
        });
        setIsFavorite(true);
        Alert.alert("Success", "Added to favorites!");
      }
    } catch (error) {
      console.error("Error toggling favorite:", error);
      Alert.alert("Error", "Failed to update favorites");
    } finally {
      setLoading(false);
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.detailContainer}>
        <Text style={styles.title}>{event.Title || 'No Title'}</Text>
        
        <View style={styles.detailSection}>
          <Text style={styles.label}>Date:</Text>
          <Text style={styles.value}>{event.Date || 'N/A'}</Text>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.label}>Description:</Text>
          <Text style={styles.value}>{event.Description || 'N/A'}</Text>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.label}>Cost:</Text>
          <Text style={styles.value}>{event.Cost || 'N/A'}</Text>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.label}>Location:</Text>
          <Text style={styles.value}>{event.Location || 'N/A'}</Text>
        </View>
        <View style={styles.detailSection}>
          <Button 
            title={isFavorite ? "Remove from Favorites" : "Add to Favorites"} 
            onPress={toggleFavorite}
            disabled={loading}
            color={isFavorite ? "#ff3b30" : "#007AFF"}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#424C4C',
    padding: 20,
  },
  detailContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  detailSection: {
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginBottom: 5,
  },
  value: {
    fontSize: 18,
    color: '#222',
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
    marginTop: 20,
  },
});

export default EventDetail;
