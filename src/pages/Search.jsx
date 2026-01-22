import {useFetch} from "../hooks/useFetch"
import { useSearchParams } from "react-router-dom";
import {Card} from "../components"
import { useEffect } from "react";
import { useTitle } from "../hooks/useTitle";

export const Search = ({apiPath}) => {
  const [searchParams] = useSearchParams();
  const queryTerm = searchParams.get("q") || "";
  const {data: movies} = useFetch(apiPath,queryTerm);

useTitle(`Search results for ${queryTerm}`);


  return  (
     <main>
      <section className="py-7">
        <p className="text-5xl text-gray-700 dark:text-white">{movies.length == 0 ? `no result found for ${queryTerm}` : `${movies.length} results found for ${queryTerm}`}</p>
      </section>
        <section className="max-w-7xl mx-auto p-7">
        <div className="flex justify-start flex-wrap gap-4">  
          { movies.map((movie) => (
            <Card key={movie.id} movie={movie}/>
          )) }
         
  </div>
        </section>
        </main>
    )
}
