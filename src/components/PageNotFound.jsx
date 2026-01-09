import Navbar from './Navbar'
import Intro from './Intro';
import Footer from './Footer'
import { Link } from 'react-router-dom';


const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4 text-center font-[Inter]">
         <div className="bg-white rounded-xl shadow-xl p-8 max-w-lg w-full transform transition-all duration-300 hover:scale-105">
        <h1 className="text-8xl font-extrabold text-red-500 mb-4">404</h1>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Page Not Found</h2>
        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <Link 
          to="/" 
          className="bg-gray-200 text-gray font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 transition duration-300 transform hover:scale-105"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};


const PageNotFound = ()=>{
  return (
    <div>      
        <NotFound/>       
    </div>
  )
}

export default PageNotFound
