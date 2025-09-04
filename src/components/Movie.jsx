import axios from "../utils/axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Loading from "./Loading";
import Topnav from "./partials/Topnav";
import Dropdown from "./partials/Dropdown";
import Cards from "./partials/Cards";
import InfiniteScroll from "react-infinite-scroll-component";
const Movie = () => {
    document.title = " SCSDB |Movies ";
  const navigate = useNavigate();
  const [category, setcategory] = useState("now_playing");
  const [movie, setmovie] = useState([]);
  const [page, setpage] = useState(1);
  const [hasMore, sethasMore] = useState(true);

  const GetMovie = async () => {
    try {
      const { data } = await axios.get(`/movie/${category}?page=${page}`);
      if (data.results.length > 0) {                        
        setmovie((prevState) => [...prevState, ...data.results]);
        setpage((prevPage) => prevPage + 1);
      } else {
        sethasMore(false);
      }
    } catch (error) {
      console.log("error: ", error);
    }
  };

  const refreshHandler = async () => {
    if (movie.length === 0) {
      await GetMovie();
    } else {
      setpage(1);
      setmovie([]);
      sethasMore(true);
      await GetMovie();
    }
  };

  useEffect(() => {
    refreshHandler();
  }, [category]);

   
        return movie.length > 0 ? (
    <div className="w-screen   bg-[#1F1E24]">
      <div className="px-[5%] w-full flex items-center justify-between  bg-[#1F1E24]">
        <h1 className="text-2xl font-semibold text-zinc-400">
          <i
            onClick={() => navigate(-1)}
            className="hover:text-[#6556CD] ri-arrow-left-line"
          ></i>{" "}
          Movie <small className="ml-2 text-sm text-zinc-600">({category}) </small>
        </h1>

        <div className="flex items-center w-[80%]">
          <Topnav />
          <Dropdown 
             title="category"
             options = {["popular","top_rated","upcoming","now_playing"]}
             fun={(e) => setcategory(e.target.value)}
          />
        </div>
      </div>

      <InfiniteScroll
        dataLength={movie.length}
        next={GetMovie}
        hasMore={hasMore}
        loader={<h1>Loading...</h1>}
      >
        <Cards data={movie} 
        title="movie" />
      </InfiniteScroll>
    </div>
  ) : (
    <Loading />
    )
}
export default Movie;