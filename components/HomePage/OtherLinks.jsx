import Container from "@/Layouts/Container";
import { Box, Flex, Image, Link, Stack, Text } from "@chakra-ui/react";
import React, { useState } from "react";
import MobileFooter from "./MobileFooter";

const OtherLinks = () => {
    return (
        <Box bgColor="rgb(39, 45, 57)" white="rgb(255, 255, 255)" pt="58px">
            <Container>
                <Flex
                    justify={"space-between"}
                    align={["flex-start"]}
                    flexDir={["column", null, "row"]}
                >
                    <MobileFooter />
                    <Flex
                        w="100%"
                        flexWrap={"wrap"}
                        align="center"
                        justify={["center", null, "flex-start"]}
                        display={["none", null, "flex"]}
                    >
                        {footerData?.map((item) => {
                            return (
                                <Box
                                    mxW="1095px"
                                    key={item?.id}
                                    mb="52px"
                                    w="100%"
                                    minW={["188px"]}
                                    maxW={["188px", "228px"]}
                                >
                                    <Text
                                        fontSize={"12px"}
                                        fontWeight={700}
                                        color="white"
                                    >
                                        {item?.title}
                                    </Text>

                                    <Flex
                                        flexDir={["row", "column"]}
                                        color="white"
                                        gap={"12px"}
                                    >
                                        <Stack w="100%">
                                            {item?.children
                                                ?.slice(0, 5)
                                                ?.map((item) => {
                                                    return (
                                                        <Link
                                                            key={item?.id}
                                                            href=""
                                                            fontSize={"12px"}
                                                        >
                                                            {item?.title}
                                                        </Link>
                                                    );
                                                })}
                                        </Stack>

                                        <Stack w="100%">
                                            {item?.children
                                                ?.slice(
                                                    5,
                                                    item?.children?.length
                                                )
                                                ?.map((item) => {
                                                    return (
                                                        <Link
                                                            key={item?.id}
                                                            href=""
                                                            fontSize={"12px"}
                                                        >
                                                            {item?.title}
                                                        </Link>
                                                    );
                                                })}
                                        </Stack>
                                    </Flex>
                                </Box>
                            );
                        })}
                    </Flex>

                    <Flex
                        display={["flex", null, "none"]}
                        borderTop={"1px solid rgba(255, 255, 255, 0.2)"}
                        // h="1px"
                        w="100%"
                        maxW="240px"
                        mx="auto"
                        pb="29px"
                    ></Flex>
                    <Box w="100%" maxW="225px" mx={["auto", null, "unset"]}>
                        <Stack
                            textAlign={["center", null, "left"]}
                            spacing={["10px", null, "2px"]}
                        >
                            <Link
                                href=""
                                fontSize={"12px"}
                                fontWeight={700}
                                color="white"
                            >
                                BLOG
                            </Link>
                            <Link
                                href=""
                                fontSize={"12px"}
                                fontWeight={700}
                                color="white"
                            >
                                {`WE'RE HIRING!`}
                            </Link>
                        </Stack>
                        <Stack
                            textAlign={["center", null, "left"]}
                            spacing={["10px", null, "2px"]}
                            mt={["10px", "24px"]}
                        >
                            <Link
                                href=""
                                fontSize={"12px"}
                                fontWeight={700}
                                color="white"
                            >
                                SUBMIT YOUR LISTINGS
                            </Link>
                            <Link
                                href=""
                                fontSize={"12px"}
                                fontWeight={700}
                                color="white"
                            >
                                WORK WITH US
                            </Link>
                            <Link
                                href=""
                                fontSize={"12px"}
                                fontWeight={700}
                                color="white"
                            >
                                NYC RENTAL NETWORK
                            </Link>{" "}
                            <Link
                                href=""
                                fontSize={"12px"}
                                fontWeight={700}
                                color="white"
                            >
                                PRESS ROOM
                            </Link>
                        </Stack>{" "}
                        <Stack
                            textAlign={["center", null, "left"]}
                            spacing={["10px", null, "2px"]}
                            mt={["10px", "24px"]}
                        >
                            <Link
                                href=""
                                fontSize={"12px"}
                                fontWeight={700}
                                color="white"
                            >
                                BROWSE ALL HOMES
                            </Link>
                            <Link
                                href=""
                                fontSize={"12px"}
                                fontWeight={700}
                                color="white"
                            >
                                NEAR ME
                            </Link>
                        </Stack>
                        <Stack
                            textAlign={["center", null, "left"]}
                            spacing={["10px", null, "2px"]}
                            mt="24px"
                        >
                            <Link
                                href=""
                                fontSize={"12px"}
                                fontWeight={300}
                                color="white"
                            >
                                Help
                            </Link>

                            <Link
                                href=""
                                fontSize={"12px"}
                                fontWeight={300}
                                color="white"
                            >
                                Terms of Use & Privacy Policy
                            </Link>
                            <Link
                                href=""
                                fontSize={"12px"}
                                fontWeight={300}
                                color="white"
                            >
                                Do Not Sell or Share My Personal Information
                            </Link>
                            <Link
                                href=""
                                fontSize={"12px"}
                                fontWeight={300}
                                color="white"
                            >
                                Cookie Preferences
                            </Link>

                            <Link
                                href=""
                                fontSize={"12px"}
                                fontWeight={300}
                                color="white"
                                display={["none", null, "inline"]}
                            >
                                Ad Choice
                            </Link>
                        </Stack>
                    </Box>
                </Flex>
                <Flex
                    // display={["flex", null, "none"]}
                    borderTop={"1px solid rgba(255, 255, 255, 0.2)"}
                    // h="1px"
                    w="100%"
                    maxW={["240px", null, "100%"]}
                    mx="auto"
                    my="29px"
                ></Flex>

                <Flex>
                    <Box
                        maxW="517px"
                        mx="auto"
                        color="white"
                        textAlign={"center"}
                    >
                        <Box fontSize="12px">
                            StreetEasy is a brand of Zillow, Inc. and registered
                            trademark of MFTB Hold Co Inc. Zillow, Inc. has a
                            real estate brokerage license in multiple states.{" "}
                            <Link
                                href="#"
                                textDecor={"underline"}
                                textUnderlineOffset={"4px"}
                            >
                                See a list of these real estate licenses
                            </Link>
                            .{" "}
                            <Link
                                href="#"
                                textDecor={"underline"}
                                textUnderlineOffset={"4px"}
                            >
                                § 442-H New York Standard Operating Procedures.
                            </Link>
                        </Box>

                        <Box mt="12px">
                            <Flex
                                align="center"
                                justify="center"
                                fontSize="12px"
                                fontWeight={700}
                                gap={["16px", null, "4px"]}
                                flexDir={["column", null, "row"]}
                            >
                                <Link href="" className="footerNav">
                                    ZILLOW
                                </Link>
                                <Link href="" className="footerNav">
                                    TRULIA
                                </Link>
                                <Link href="" className="footerNav">
                                    HOTPADS
                                </Link>
                                <Link href="" className="footerNav">
                                    OUT
                                </Link>
                                <Link href="" className="">
                                    EAST
                                </Link>
                            </Flex>
                        </Box>

                        <Flex
                            fontSize={"12px"}
                            color="white"
                            mt={["36px", null, "10px"]}
                            mb="50px"
                            align={"center"}
                            justify={"center"}
                        >
                            <Text className="footerNav">
                                Zillow Inc. Sites © 2006-2024 Zillow
                            </Text>
                            <Text
                                className="footerNav"
                                display={["none", null, "block"]}
                            >
                                Made in NYC
                            </Text>
                            <Text display={["none", null, "block"]}>
                                Powered by Bikes, Coffee, and Doughnuts.
                            </Text>
                        </Flex>
                    </Box>
                </Flex>
                <Image src="/img/footer.svg" alt="footer image" w="100%" />
            </Container>
        </Box>
    );
};

export default OtherLinks;

export const sideData = [];

export const footerData = [
    {
        id: 1,
        title: "MANHATTAN",
        children: [
            {
                id: 1,
                title: "Roosevelt Island",
                href: "",
            },
            {
                id: 2,
                title: "All Downtown",
                href: "",
            },
            {
                id: 3,
                title: "Civic Center",
                href: "",
            },
            {
                id: 4,
                title: "Financial District",
                href: "",
            },
            {
                id: 5,
                title: "Fulton/Seaport",
                href: "",
            },
            {
                id: 6,
                title: "Tribeca",
                href: "",
            },
            {
                id: 7,
                title: "Stuyvesant Town/PCV",
                href: "",
            },
            {
                id: 8,
                title: "Soho",
                href: "",
            },
            {
                id: 9,
                title: "Hudson Square",
                href: "",
            },
            {
                id: 10,
                title: "Little Italy",
                href: "",
            },
        ],
    },
    {
        id: 2,
        title: "BRONX",
        children: [
            {
                id: 1,
                title: "Mott Haven",
                href: "",
            },
            {
                id: 2,
                title: "North New York",
                href: "",
            },
            {
                id: 3,
                title: "Melrose",
                href: "",
            },
            {
                id: 4,
                title: "Port Morris",
                href: "",
            },
            {
                id: 5,
                title: "Hunts Point",
                href: "",
            },
            {
                id: 6,
                title: "Longwood",
                href: "",
            },
            {
                id: 7,
                title: "Morrisania",
                href: "",
            },
            {
                id: 8,
                title: "Claremont",
                href: "",
            },
            {
                id: 9,
                title: "Crotona Park East",
                href: "",
            },
            {
                id: 10,
                title: "Highbridge",
                href: "",
            },
        ],
    },
    {
        id: 3,
        title: "BROOKLYN",
        children: [
            {
                id: 1,
                title: "Greenpoint",
                href: "",
            },
            {
                id: 2,
                title: "Williamsburg",
                href: "",
            },
            {
                id: 3,
                title: "East Williamsburg",
                href: "",
            },
            {
                id: 4,
                title: "Downtown Brooklyn",
                href: "",
            },
            {
                id: 5,
                title: "Fort Greene",
                href: "",
            },
            {
                id: 6,
                title: "Brooklyn Heights",
                href: "",
            },
            {
                id: 7,
                title: "Boerum Hill",
                href: "",
            },
            {
                id: 8,
                title: "DUMBO",
                href: "",
            },
            {
                id: 9,
                title: "Vinegar Hill",
                href: "",
            },
            {
                id: 10,
                title: "Bedford-Stuyvesant",
                href: "",
            },
        ],
    },
    {
        id: 4,
        title: "QUEENS",
        children: [
            {
                id: 1,
                title: "Astoria",
                href: "",
            },
            {
                id: 2,
                title: "Ditmars-Steinway",
                href: "",
            },
            {
                id: 3,
                title: "Long Island City",
                href: "",
            },
            {
                id: 4,
                title: "Hunters Point",
                href: "",
            },
            {
                id: 5,
                title: "Sunnyside",
                href: "",
            },
            {
                id: 6,
                title: "Woodside",
                href: "",
            },
            {
                id: 7,
                title: "Jackson Heights",
                href: "",
            },
            {
                id: 8,
                title: "East Elmhurst",
                href: "",
            },
            {
                id: 9,
                title: "North Corona",
                href: "",
            },
            {
                id: 10,
                title: "Elmhurst",
                href: "",
            },
        ],
    },
    {
        id: 5,
        title: "STATEN ISLAND",
        children: [
            {
                id: 1,
                title: "North Shore",
                href: "",
            },
            {
                id: 2,
                title: "Arlington",
                href: "",
            },
            {
                id: 3,
                title: "Clifton",
                href: "",
            },
            {
                id: 4,
                title: "Elm Park",
                href: "",
            },
            {
                id: 5,
                title: "Grymes Hill",
                href: "",
            },
            {
                id: 6,
                title: "Howland Hook",
                href: "",
            },
            {
                id: 7,
                title: "Mariners Harbor",
                href: "",
            },
            {
                id: 8,
                title: "New Brighton",
                href: "",
            },
            {
                id: 9,
                title: "Park Hill",
                href: "",
            },
            {
                id: 10,
                title: "Port Richmond",
                href: "",
            },
        ],
    },
    {
        id: 6,
        title: "NEW JERSEY",
        children: [
            {
                id: 1,
                title: "Cliffside Park",
                href: "",
            },
            {
                id: 2,
                title: "Edgewater",
                href: "",
            },
            {
                id: 3,
                title: "Fort Lee",
                href: "",
            },
            {
                id: 4,
                title: "Jersey City",
                href: "",
            },
            {
                id: 5,
                title: "Historic Downtown",
                href: "",
            },
            {
                id: 6,
                title: "Waterfront",
                href: "",
            },
            {
                id: 7,
                title: "Paulus Hook",
                href: "",
            },
            {
                id: 8,
                title: "The Heights",
                href: "",
            },
            {
                id: 9,
                title: "Journal Square",
                href: "",
            },
            {
                id: 10,
                title: "McGinley Square",
                href: "",
            },
        ],
    },
];
