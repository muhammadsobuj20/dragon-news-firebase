import React from "react";
import { Outlet, useNavigation } from "react-router";
import Header from "../components/Header";
import LatestNews from "../components/LatestNews";
import Navbar from "../components/Navbar";
import LeftAside from "../components/HomeLayout/LeftAside";
import RightAside from "../components/HomeLayout/RightAside";
import Loading from "../Pages/Loading";
const HomeLayout = () => {
  const { state } = useNavigation();
  return (
    <div>
      <header>
        <Header />
        <section className="w-11/12 mx-auto my-3">
          <LatestNews />
        </section>

        <nav className="w-11/12 mx-auto my-3">
          <Navbar />
        </nav>
      </header>
      <main>
        <section className="main w-11/12 mx-auto my-3 grid grid-cols-12 gap-4">
          <aside className="left-nav col-span-3 sticky top-0 h-fit">
            <LeftAside />
          </aside>
          <section className="main col-span-6">
            {state == "loading" ? <Loading /> : <Outlet></Outlet>}
          </section>
          <aside className="right-nav col-span-3 sticky top-0 h-fit">
            <RightAside />
          </aside>
        </section>
      </main>
    </div>
  );
};

export default HomeLayout;
