
import { useEffect } from "react";
import axios from "axios";
import { Popular_Movie, options } from "../utils/constant";
import { useDispatch } from "react-redux";
import { getPopularMovie } from "../redux/movieSlice";

const usePopularMovies = () => {

    const dispatch = useDispatch();

    const getPopularMovies = async () => {
        try {
            const res = await axios.get(Popular_Movie, options);
            dispatch(getPopularMovie(res.data.results));
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getPopularMovies();
    }, []);

};

export default usePopularMovies;
