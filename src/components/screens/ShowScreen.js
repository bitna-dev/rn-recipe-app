import { Text } from "@rneui/base";
import React from "react";
import { View } from "react-native";
import RecipeContainer from "../containers/RecipeContainer.js";

const ShowScreen = ({ navigation, route }) => {
	return <RecipeContainer navigation={navigation} route={route} />;
};

export default ShowScreen;
