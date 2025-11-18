import Herosection from "../components/Herosection";
import BookLists from "../components/BookLists";
import CinemaLandingPage from "./CinemaLanding";
import ChooseSeats from "./ChooseSeat";

function Home() {
  
  return (
    <>
      <Herosection/>
      <BookLists/>
      {/* <CinemaLandingPage></CinemaLandingPage>
      <ChooseSeats></ChooseSeats> */}
    </>
  );
}

export default Home;
