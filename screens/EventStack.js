import { createNativeStackNavigator } from "@react-navigation/native-stack";
import EventList from "./EventList";
import EventDetail from "./EventDetail";

const Stack = createNativeStackNavigator();
const EventStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen component={EventList} name="EventList" />
      <Stack.Screen component={EventDetail} name="EventDetail" />
    </Stack.Navigator>
  );
};

export default EventStack;
