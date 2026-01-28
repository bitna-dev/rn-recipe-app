import { ListItem, Text } from "@rneui/base";
import React, { useState } from "react";
import { View } from "react-native";
import Form from "./forms/Form";
import { getRecipes } from "../../services/api";
import Loading from "../shared/Loading";
import RecipeList from "../lists/RecipeList";

const RecipesContainer = ({ navigation }) => {
	const [isLoading, setIsLoading] = useState(false);

	const [ingredient, setIngredient] = useState(null);
	const [recipes, setRecipes] = useState([]);
	const handleInputChange = (ingredient) => setIngredient(ingredient);

	const handleSubmit = async () => {
		setIsLoading(true);
		const res = await getRecipes(ingredient);

		setRecipes(res);

		setIsLoading(false);
	};

	return (
		<View>
			<Form onInputChange={handleInputChange} onSubmit={handleSubmit} />
			{isLoading ? (
				<Loading />
			) : (
				<View>
					{recipes && (
						<View>
							<RecipeList navigation={navigation} recipes={recipes} />
						</View>
					)}
				</View>
			)}
		</View>
	);
};

export default RecipesContainer;
