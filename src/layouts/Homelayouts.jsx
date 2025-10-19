import React from "react";
import { Outlet, useNavigation } from "react-router";
import Header from "../Components/Header/Header";
import LastesNews from "../Components/LastesNews/LastesNews";
import Navbar from "../Components/Navbar/Navbar";
import LeftAside from "../Components/HomeLayouts11/LeftAside";
import RightAside from "../Components/HomeLayouts11/RightAside";
import Loading from "../pages/Loading/Loading";
// import LastesNews from "../Components/LastesNews/LastesNews";

const Homelayouts = () => {
  const {state}=useNavigation()
  return (
    <div>
      <header>
        <Header></Header>
        <section className="w-11/12 mx-auto my-3">
          <LastesNews></LastesNews>
        </section>
        <nav className="w-11/12 mx-auto my-3">
          <Navbar></Navbar>
        </nav>
      </header>
      <main  className="w-11/12 mx-auto my-3  grid grid-cols-12 gap-5">
        <aside  className="col-span-3 sticky top-0 h-fit">
          <LeftAside></LeftAside>
        </aside>

        <section className="main col-span-6">
          {state=="loading"? <Loading/> :<Outlet></Outlet> }
          
        </section>
        <aside className="col-span-3 sticky top-0 h-fit">
          <RightAside></RightAside>
        </aside>
      </main>
    </div>
  );
};

export default Homelayouts;
