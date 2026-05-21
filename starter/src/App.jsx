import { useEffect, useState } from "react";
import Loading from "./Loading";
import Tours from "./Tours";

const url = "https://www.course-api.com/react-tours-project";

/*
This application leverages React hooks and effective use of high 
order functions and the fetch API to fetch a list of tours from 
an API endpoint and displays them to the user. The user can remove 
tours from the list, and if there are no tours left, they can refresh 
the list by clicking a button. The app also shows a loading component 
while fetching data from the API.
*/
const App = () => {
  //State to track whether the app is currently fetching data from the API
  const [isLoading, setIsLoading] = useState(true);
  //State to hold the list of tours fetched from the API
  const [tours, setTours] = useState([]);

  //Function to remove a tour from the list based on its id
  const removeTour = (id) => {
    const newTours = tours.filter((tour) => tour.id !== id);
    setTours(newTours);
  };

  //Function to fetch tours from the API and update the state accordingly
  const fetchTours = async () => {
    //Set loading state to true before starting the fetch operation
    setIsLoading(true);
    //Use try-catch block to handle any errors that may occur during the fetch operation
    try {
      //Fetch data from the API endpoint and convert the response to JSON
      const res = await fetch(url);
      //Update the tours state with the fetched data
      const tours = await res.json();
      //Set loading state to false after the data has been fetched and processed
      setIsLoading(false);
      //Update the tours state with the fetched data
      setTours(tours);
      //Log the fetched tours to the console for debugging purposes
      console.log(tours);
    } catch (error) {
      //Log any errors that occur during the fetch operation to the console
      console.error("Error fetching tours:", error);
      //Set loading state to false if an error occurs to stop showing the loading component
      setIsLoading(false);
    }
  };

  useEffect(() => {
    //Fetch only once when the component is mounted
    fetchTours();
  }, []);

  if (isLoading) {
    //Show loading component while fetching data
    return (
      <main>
        <Loading />
      </main>
    );
  }

  if (tours.length === 0) {
    //Show message and refresh button if there are no tours left
    return (
      <main>
        <article>
          <h2>No tours</h2>
          <button type="button" className="btn" onClick={() => fetchTours()}>
            Refresh
          </button>
        </article>
      </main>
    );
  }
  return (
    //Show tours component if there are tours to display
    <main>
      <Tours tours={tours} removeTour={removeTour} />
    </main>
  );
};
export default App;
