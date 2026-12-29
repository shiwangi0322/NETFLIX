
import { useEffect } from "react";
import axios from "axios";
import { UpcomingMovies, options } from "../utils/constant";
import { useDispatch } from "react-redux";
import { getUpcomingMovies } from "../redux/movieSlice";

const useUpcomingMovie = () => {

    const dispatch = useDispatch();

    const getUpcomingMovie = async () => {
        try {
            const res = await axios.get(UpcomingMovies, options);
            dispatch(getUpcomingMovies(res.data.results));
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getUpcomingMovie();
    }, []);

};

export default useUpcomingMovie;