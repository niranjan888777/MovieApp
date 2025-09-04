import axios from "axios";

const instance = axios.create({
  baseURL: "https://api.themoviedb.org/3/",
  headers: {
    accept: "application/json",
    Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2OTU1NTFmZWViYzA3NjJmOTMyMzU5NjliMzBkNDBjMCIsIm5iZiI6MTcyMzc4ODc3OS42NzgwMDAyLCJzdWIiOiI2NmJlZWRlYmIzNWU5MWUxNTcwNWU2YTUiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.z17W2ljUm8QtF7oHvYazG4zz6DJCt73RsVPSOWu3qjo"
  }
});

export default instance;
