import { Box } from "@chakra-ui/react";
import React from "react";
import NavBar from "../Common/NavBar";
import Hero from "./Hero";
import ProductDetails from "./ProductDetails";
import SellYourHouse from "./SellYourHouse";
import DreamHome from "./DreamHome";
import HomeSearch from "./HomeSearch";
import MasterMarket from "./MasterMarket";
import Guides from "./Guides";
import Nyc from "./Nyc";
import Professionnal from "./Professionnal";
import Socials from "./Socials";
import OtherLinks from "./OtherLinks";

const HomePage = () => {
    return (
        <Box>
            <NavBar />
            <Hero />
            <Box bg="#f5f5f5">
                <ProductDetails />
            </Box>
            <DreamHome />
            <HomeSearch />
            <MasterMarket />
            <Guides />
            <Nyc />
            <Professionnal />
            <Socials />
            <OtherLinks />
        </Box>
    );
};

export default HomePage;
