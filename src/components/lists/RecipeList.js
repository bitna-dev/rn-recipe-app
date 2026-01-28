import { Image, ListItem } from "@rneui/base";
import { FlatList, View } from "react-native";
import RecipeCard from "../shared/RecipeCard.js";

const RecipeList = ({ recipes, navigation }) => {
	return (
		<FlatList
			data={recipes}
			renderItem={({ item }) => {
				const { image, label, source, url } = item.recipe;
				console.log(image);
				return <RecipeCard navigation={navigation} image={image} label={label} source={source} url={url} />;
			}}
		/>
	);
};

export default RecipeList;
