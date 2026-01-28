import { Button, Card, Text } from "@rneui/base";
import React from "react";

const RecipeCard = ({ image, label, source, url, navigation }) => {
	return (
		<Card>
			<Card.Title>{label}</Card.Title>
			<Card.Divider />
			<Card.Image style={{ padding: 0 }} source={{ uri: image }} />
			<Text style={{ marginBotton: 10 }}>{source}</Text>
			<Button
				buttonStyle={{ borderRadius: 10, marginLeft: 0, marginRight: 0, marginBottom: 0 }}
				onPress={() => {
					navigation.navigate("Show", {
						label,
						url,
					});
				}}
			>
				View
			</Button>
		</Card>
	);
};

export default RecipeCard;
