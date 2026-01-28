import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen.js";
import ShowScreen from "../screens/ShowScreen.js";

const Stack = createNativeStackNavigator();

const AppStack = () => {
	return (
		<NavigationContainer>
			<Stack.Navigator>
				<Stack.Screen
					name="Home"
					component={HomeScreen}
					options={{
						title: "Recipe App",
						headerStyle: { backgroundColor: "#2c3e50" },
						headerTitleStyle: { color: "#fff" },
					}}
				/>
				<Stack.Screen
					name="Show"
					component={ShowScreen}
					options={({ route }) => ({
						title: route.params.label,
						headerBackTitle: "Back",
					})}
				/>
			</Stack.Navigator>
		</NavigationContainer>
	);
};

export default AppStack;
