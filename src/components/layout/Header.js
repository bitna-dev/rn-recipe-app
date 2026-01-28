import { Header as HeaderRNE } from "@rneui/base";
import React from "react";

const RNEHeader = () => {
	return (
		<HeaderRNE
			backgroundColor="#2c3e50"
			centerComponent={{
				text: "Recipe App",
				style: { color: "#fff", fontSize: 18 },
			}}
		></HeaderRNE>
	);
};

export default RNEHeader;
