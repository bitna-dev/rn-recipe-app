import { Button, Text } from "@rneui/base";
import React from "react";
import { StyleSheet, View } from "react-native";
import WebView from "react-native-webview";

const RecipeContainer = ({ navigation, route }) => {
	const { label, url } = route.params;
	return (
		<View style={styles.recipeContainer}>
			<View style={styles.recipeContainerItem}>
				<Text>{label}</Text>
			</View>
			<View style={styles.webview}>
				<WebView source={{ uri: url }} />
			</View>
		</View>
	);
};

export default RecipeContainer;

const styles = StyleSheet.create({
	recipeContainer: {
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		justifyContent: "center",
	},
	recipeContainerItem: {
		marginBlock: 20,
	},
	webview: {
		width: "90%",
		height: "90%",
	},
});
