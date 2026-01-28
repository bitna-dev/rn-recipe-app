import axios from "axios";
import { BASE_URL, APP_KEY, APP_ID, TYPE } from "../config/apiConfig";

import qs from "qs";

export const getRecipes = async (ingredient) => {
	try {
		const params = {
			q: ingredient,
			app_key: APP_KEY,
			app_id: APP_ID,
			type: TYPE,
			field: ["url", "image", "label", "source"],
		};

		const recipeAxios = axios.create({
			paramsSerializer: (params) => qs.stringify(params, { arrayFormat: "repeat" }),
		});
		const res = await recipeAxios.get(BASE_URL, { params });

		return res.data.hits;
	} catch (error) {
		throw error;
	}
};
