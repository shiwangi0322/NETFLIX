
import { useEffect } from "react";
import axios from "axios";
import { TopRatedMovies, options } from "../utils/constant";
import { useDispatch } from "react-redux";
import { getTopRatedMovie } from "../redux/movieSlice";

const useTopRatedMovies = () => {

    const dispatch = useDispatch();

    const getTopRatedMovies = async () => {
        try {
            const res = await axios.get(TopRatedMovies, options);
            dispatch(getTopRatedMovie(res.data.results));
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getTopRatedMovies();
    }, []);

};

export default useTopRatedMovies;