import { Link } from 'react-router-dom'
import PageNotFoundImage from '../assets/images/pagenotfound.png'
import { Button } from "../components";
import { useEffect } from 'react';
import { useTitle } from '../hooks/useTitle';


export const PageNotFound = () => {

useTitle("Page Not Found");

  return (
    <main>
      <section className="flex flex-col justify-center px-2">
        <div className="flex flex-col items-center my-4">
          <p className='text-7xl text-gray-700 font-bold my-10 dark:text-white'>404 Not Found</p>
          
        </div>
        <div className='max-w-lg  mx-auto'>
        <img className='rounded' src={PageNotFoundImage} alt="Page Not Found" />
        </div>
        <div className='flex justify-center my-4'>
          <Link to="/">
            <Button>Back To Cinemate</Button>      
          </Link>
          </div>
      </section>
    </main>
  )
}
