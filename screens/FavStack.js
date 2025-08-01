import { createNativeStackNavigator } from "@react-navigation/native-stack";
import FavList from "./FavList";
import EventDetail from "./EventDetail";

const Stack = createNativeStackNavigator();
const FavStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen component={FavList} name="FavList" />
      <Stack.Screen component={EventDetail} name="EventDetail" />
    </Stack.Navigator>
  );
};

export default FavStack;
