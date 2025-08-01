import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { collection, getDocs } from "firebase/firestore";
import { FirebaseDB } from "../config/FirebaseConfig";

const FavList = ({ navigation, route }) => {
  const [eventList, setEventList] = useState([]);

  const getAllEvents = async () => {
    try {
      const collectionRef = collection(FirebaseDB, "FavEventDB");
      
      const eventDocs = await getDocs(collectionRef);
      const localEvents = [];
      eventDocs.forEach((doc) => {
        const Event = {
          id: doc.id,
          ...doc.data(),
        };

        localEvents.push(Event);
      });
      setEventList(localEvents);
    } catch (error) {
      console.log(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getAllEvents();
    }, [])
  );

  const EventItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.buttonStyle}
      onPress={() => navigation.navigate('EventDetail', { event: item })}
    >
      <Text style={styles.buttonText}>{item.Title}</Text>
      <Text style={styles.buttonText}>{item.Date}</Text>
      <Text style={styles.buttonText}>{item.Cost}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        keyExtractor={(item) => item.id}
        data={eventList}
        renderItem={({ item }) => <EventItem item={item} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#424C4C",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonStyle: {
    marginVertical: 10,
    alignItems: "center",
    justifyContent: "center",
    width: "75%",
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderRadius: 5,
    backgroundColor: "#131616",
  },
  buttonText: {
    fontSize: 16,
    color: "white",
    fontWeight: "700",
    textAlign: 'center',
    marginVertical: 2,
  },
});

export default FavList;
