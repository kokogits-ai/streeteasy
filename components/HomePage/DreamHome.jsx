import Container from "@/Layouts/Container";
import { Box, Flex, Image, Text } from "@chakra-ui/react";
import React from "react";

const DreamHome = () => {
    return (
        <Box
            p={["32px 24px 56px", "80px 48px 56px"]}
            bgColor={"rgb(220, 246, 255)"}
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
                        {`Don't miss your dream home`}
                    </Text>

                    <Text
                        mt="4px"
                        fontSize={["24px", null, "28px"]}
                        lineHeight={"36px"}
                        textAlign="center"
                        fontWeight={"300"}
                        as="h3"
                    >
                        Build a profile and let the best listings come to you
                    </Text>
                </Box>

                <Flex
                    p="56px 0px 40px"
                    align={"center"}
                    justify={"space-evenly"}
                    flexDir={["column", null, "row"]}
                    gap="16px"
                >
                    {[
                        {
                            id: 1,
                            img: "/img/h_1.svg",
                            title: "Tell us your needs",
                        },
                        {
                            id: 2,
                            img: "/img/h_2.svg",
                            title: "Save your top searches",
                        },
                        {
                            id: 3,
                            img: "/img/h_3.svg",
                            title: "See new listings instantly",
                        },
                        {
                            id: 4,
                            img: "/img/h_4.svg",
                            title: "Get the right home for you",
                        },
                    ].map((item) => {
                        return (
                            <Flex
                                key={item?.id}
                                align={"center"}
                                gap="16px"
                                justify={"center"}
                                flexDir={["row", null, "column"]}
                            >
                                <Box>
                                    <Image src={item?.img} alt="img" />
                                </Box>
                                <Text
                                    fontSize={"22px"}
                                    fontWeight={"300"}
                                    textAlign={["left", null, "center"]}
                                >
                                    {item?.title}
                                </Text>
                            </Flex>
                        );
                    })}
                </Flex>

                <Flex justify={"center"}>
                    <button className="dTBrgp">BUILD YOUR PROFILE</button>
                </Flex>
            </Container>
        </Box>
    );
};

export default DreamHome;
