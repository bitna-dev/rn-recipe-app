import { Ionicons } from "@expo/vector-icons";
import { Button, Input } from "@rneui/base";
import { StyleSheet, View } from "react-native";

const Form = ({ onInputChange, onSubmit }) => {
	return (
		<View style={styles.formContainer}>
			<View style={[styles.formItems, styles.input]}>
				<Input
					leftIcon={<Ionicons name="search" />}
					placeholder="Beef, Pork or ..chicken"
					onChangeText={(value) => {
						onInputChange(value);
					}}
				/>
			</View>
			<View style={styles.formItems}>
				<Button color="primary" type="submit" onPress={onSubmit}>
					Search
				</Button>
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	formContainer: {
		display: "flex",
		flexDirection: "row",
		alignItems: "center",
		width: "100%",
		justifyContent: "center",
		marginTop: 20,
	},
	formItems: {
		display: "inline-flex",
	},
	input: {
		width: "65%",
	},
});

export default Form;
