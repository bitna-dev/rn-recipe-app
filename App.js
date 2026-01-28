import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

import { createTheme, ThemeProvider } from "@rneui/themed";
import { SafeAreaProvider } from "react-native-safe-area-context";
import RNEHeader from "./src/components/layout/Header";
import RecipesContainer from "./src/components/containers/RecipesContainer";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AppStack from "./src/components/stacks/AppStack";

const theme = createTheme({
	lightColors: {
		primary: "blue",
	},
	darkColors: {
		primary: "blue",
	},
	components: {
		Button: {
			raised: true,
		},
	},
});

export default function App() {
	return (
		<ThemeProvider theme={theme}>
			<SafeAreaProvider>
				{/* <RNEHeader /> */}
				<StatusBar style="auto" />
				<AppStack />
			</SafeAreaProvider>
		</ThemeProvider>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#fff",
		alignItems: "center",
		justifyContent: "center",
	},
});
