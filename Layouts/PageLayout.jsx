import { Box } from "@chakra-ui/react";
import Head from "next/head";
import React from "react";

const PageLayout = ({ title = "Home Page", children }) => {
    return (
        <>
            <Head>
                <title>NYC Real Estate Search | StreetEasy</title>
                <meta
                    name="description"
                    content="Find New York City apartments for rent and for sale at StreetEasy. StreetEasy is a Real Estate Search Engine for apartments and real estate in Manhattan and New York City. Search our site for apartments, condos, coops, lofts, townhouses and new construction homes in Manhattan, Brooklyn, Bronx, Queens and Staten Island."
                />
                <link
                    rel="apple-touch-icon"
                    type="image/x-icon"
                    href="https://cdn-assets-s3.streeteasy.com/assets/favicon/152-d67c986b097bf02722bfe945c9ba3c976e7b96793235446d4c5b88c3e79dc1ec.png"
                />
                <link
                    rel="apple-touch-icon"
                    type="image/x-icon"
                    href="//cdn-assets-s3.streeteasy.com/assets/favicon/76-682975806745b092466611d72c2a15454801db2a4dc55ee54cb49c86c09c6371.png"
                    sizes="76x76"
                />
                <link
                    rel="apple-touch-icon"
                    type="image/x-icon"
                    href="//cdn-assets-s3.streeteasy.com/assets/favicon/120-c0cd58edd4d6d49d41ca133494e5957af5c62d37e3aa7c4922934c29f7028570.png"
                    sizes="120x120"
                />
                <link
                    rel="apple-touch-icon"
                    type="image/x-icon"
                    href="https://cdn-assets-s3.streeteasy.com/assets/favicon/152-d67c986b097bf02722bfe945c9ba3c976e7b96793235446d4c5b88c3e79dc1ec.png"
                    sizes="152x152"
                />
                <link
                    rel="icon"
                    type="image/x-icon"
                    href="//cdn-assets-s3.streeteasy.com/assets/favicon/favicon-0fd96e05c49a1589fc58ca50c23b55a22977048acb51182337eed4d9a8f4310f.ico"
                />

                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />
                <link
                    rel="icon"
                    href="https://cdn-assets-s3.streeteasy.com/assets/favicon/152-d67c986b097bf02722bfe945c9ba3c976e7b96793235446d4c5b88c3e79dc1ec.png"
                />
            </Head>

            <Box>{children}</Box>
        </>
    );
};

export default PageLayout;
