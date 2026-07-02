import axios from "axios"
export const getAnimeApi = async () =>{
    const response = await axios.get(
        "https://api.jikan.moe/v4/seasons/2019/fall?sfw"
    )
    console.log("response",response);
    return response.data
}