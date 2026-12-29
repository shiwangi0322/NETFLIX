
import { createSlice } from "@reduxjs/toolkit";

const movieSlice = createSlice({
    name: "movie",
    initialState: {
        nowPlayingMovies: null,
        Popular_Movie: null,
        TopRatedMovie: null,
        upcomingMovies: null,
    },
    reducers: { // actions
        getNowPlayingMovies: (state, action) => {
            state.nowPlayingMovies = action.payload;
        },
        getPopularMovie: (state, action) => {
            state.Popular_Movie = action.payload;
        },
        getTopRatedMovie: (state, action) => {
            state.TopRatedMovie = action.payload;
        },
        getUpcomingMovies: (state, action) => {
            state.upcomingMovies = action.payload;
        }
    }
});

export const {
    getNowPlayingMovies,
    getPopularMovie,
    getTopRatedMovie,
    getUpcomingMovies
} = movieSlice.actions;

export default movieSlice.reducer;