import {Link} from "react-router-dom" 

export const Card = ({movie}) => {
  const {id,original_title,overview,poster_path,backdrop_path} = movie;
  const api_key = import.meta.env.VITE_API_KEY;
  const image = poster_path ?
   `https://image.tmdb.org/t/p/original${poster_path}?api_key=${api_key}` :
   `https://image.tmdb.org/t/p/original${backdrop_path}?api_key=${api_key}`;

  return (
    <div className="bg-neutral-primary-soft block max-w-sm p-6 border border-default rounded-base shadow-xs">
    <Link to={`/movie/${id}`}>
        <img className="rounded-base" src={image} alt="" />
    </Link>
    <Link to={`/movie/${id}`}>
        <h5 className="mt-6 mb-2 text-2xl font-semibold tracking-tight text-heading dark:text-white">{original_title}</h5>
    </Link>
    <p className="mb-6 text-body dark:text-white">{overview}</p>
   
</div>
  )
}
