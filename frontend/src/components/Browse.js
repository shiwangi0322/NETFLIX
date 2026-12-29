
import React, { useEffect } from 'react';
import Header from './Header';
import MainContainer from './MainContainer';
import MovieContainer from './MovieContainer';
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from 'react-redux';
import useNowPlayingMovies from "../hooks/useNowPlayingMovies";
import usePopularMovies from "../hooks/usePopularMovies";
import useTopRatedMovies from "../hooks/useTopRatedMovies";
import useUpcomingMovie from "../hooks/useUpcomingMovie";




const Browse = () => {
  const user = useSelector(store => store.user.user);

  const navigate = useNavigate()
  ;


  //custom hooks 
useNowPlayingMovies();
 usePopularMovies();
 useTopRatedMovies();
  useUpcomingMovie();



  
 useEffect(() => {
  if (!user) {
    navigate("/");
  } 
}, [user, navigate]);

  return (
    <div>
      <Header />
      <div>
<MainContainer/>
<MovieContainer/>
      </div>
    </div>
  );
};

export default Browse;
