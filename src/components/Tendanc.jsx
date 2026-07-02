import { useEffect } from "react";
import { useDispatch ,useSelector} from "react-redux";
import { fetchAnime } from "../store/slices/animeSlice";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Avatar,
  LinearProgress,
  CircularProgress,
} from "@mui/material";

export default function TendanceCard() {
    const dispatch = useDispatch()
    const {loading : isLoding ,anime} =useSelector((state) => state.anime)
    useEffect(() => {
    dispatch(fetchAnime())
    },[dispatch])

    if(isLoding){
        return <CircularProgress color="secondary" />
    }
    console.log("data",anime);
    
    return(
        <></>
    )
}