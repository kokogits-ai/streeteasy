import Container from "@/Layouts/Container";
import { Box, Flex, Image, Link, Text } from "@chakra-ui/react";
import React from "react";

const HomeSearch = () => {
    return (
        <Box
            p={["32px 0px 56px 0px", null, "80px 48px 56px"]}
            bgColor={"#fdf0e5"}
        >
            <Container>
                <Box color="">
                    <Text
                        fontSize={["32px", "40px"]}
                        lineHeight={"40px"}
                        textAlign="center"
                        fontWeight={"300"}
                        as="h2"
                        color={"rgb(26, 31, 44)"}
                    >
                        Home search built for the big city
                    </Text>

                    <Text
                        mt="8px"
                        fontSize={["24px", null, "28px"]}
                        lineHeight={"36px"}
                        textAlign="center"
                        fontWeight={"300"}
                        as="h3"
                    >
                        Filter by popular NYC amenities like pets allowed,
                        elevator & doorman
                    </Text>

                    <Box textAlign={"center"}>
                        <Link
                            href="#"
                            fontSize={"12px"}
                            textDecor={"underline"}
                            color="rgb(22, 77, 180)"
                            fontWeight={700}
                        >
                            SEE TOP FILTERS
                        </Link>
                    </Box>
                </Box>

                <Flex py="31px" align={"center"} justify={"center"}>
                    {[
                        { id: 1, img: "/img/f_1.svg", label: "Pets allowed" },
                        { id: 2, img: "/img/f_2.svg", label: "Elevator" },
                        { id: 3, img: "/img/f_3.svg", label: "Doorman" },
                    ].map((item) => {
                        return (
                            <Box
                                key={item?.id}
                                border={[
                                    "none",
                                    null,
                                    "1px solid rgb(230, 230, 230)",
                                ]}
                                m={["none", null, "12px"]}
                                textAlign={"left"}
                            >
                                <Image
                                    src={item?.img}
                                    alt="image illuatration"
                                />
                                <Box
                                    p="12px 10px"
                                    bgColor={"white"}
                                    display={["none", null, "block"]}
                                >
                                    <label className="Typography__Body-sc-100sue7-0 styled__Label-sc-uv8rew-1 bifKRW fzcssu">
                                        <input
                                            type="checkbox"
                                            name="pets"
                                            value="Pets allowed"
                                            className="bUnkwT"
                                        />
                                        {item?.label}
                                    </label>
                                </Box>
                            </Box>
                        );
                    })}
                </Flex>

                <Flex
                    py="31px"
                    align={"center"}
                    justify={"center"}
                    flexDir={"column"}
                    gap="10px"
                    display={["flex", null, "none"]}
                >
                    {[
                        { id: 1, img: "/img/f_1.svg", label: "Pets allowed" },
                        { id: 2, img: "/img/f_2.svg", label: "Elevator" },
                        { id: 3, img: "/img/f_3.svg", label: "Doorman" },
                    ].map((item) => {
                        return (
                            <Box
                                w="100%"
                                maxW="418px"
                                key={item?.id}
                                border={[
                                    "none",
                                    null,
                                    "1px solid rgb(230, 230, 230)",
                                ]}
                                // m="12px"
                                textAlign={"left"}
                            >
                                <Box
                                    p="12px 10px"
                                    bgColor={"white"}
                                    display={["block", null, "none"]}
                                >
                                    <label className="Typography__Body-sc-100sue7-0 styled__Label-sc-uv8rew-1 bifKRW fzcssu">
                                        <input
                                            type="checkbox"
                                            name="pets"
                                            value="Pets allowed"
                                            className="bUnkwT"
                                        />
                                        {item?.label}
                                    </label>
                                </Box>
                            </Box>
                        );
                    })}
                </Flex>
                <Flex
                    align={"center"}
                    gap="16px"
                    justify={"center"}
                    flexDir={["column", null, "row"]}
                >
                    <button className="dTBrgp">BUILD YOUR PROFILE</button>
                    <button className="dTBrgp">BUILD YOUR PROFILE</button>
                </Flex>
            </Container>
        </Box>
    );
};

export default HomeSearch;
