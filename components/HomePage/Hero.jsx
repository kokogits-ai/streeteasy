import { Box, Flex, Image, Link, Text } from "@chakra-ui/react";
import React from "react";
import HeroForm from "./HeroForm";
import Container from "@/Layouts/Container";
import AuthModal from "../Common/AuthModal";

const Hero = () => {
    return (
        <>
            <Box className="kQJCDD" bgColor="rgb(220, 246, 255)">
                <Box pos="relative" zIndex={"500"}>
                    <Box h="56px"></Box>
                    <Container>
                        <Box>
                            <Text
                                as="h1"
                                p={["40px 0 26px", null, "96px 0 50px"]}
                                fontSize={["32px", null, "40px"]}
                                fontWeight={300}
                                textAlign={"center"}
                            >
                                The easiest way to rent, buy & now{" "}
                                <Link
                                    href="#"
                                    alt="Sell"
                                    color={"#1876DB"}
                                    fontWeight={600}
                                    textDecor={"underline"}
                                    textDecorationThickness={"1px"}
                                    textUnderlineOffset={"3px"}
                                    _hover={{ textDecorationThickness: "1px" }}
                                >
                                    sell
                                </Link>{" "}
                                in NYC
                            </Text>
                        </Box>
                        {/* Form */}
                        <HeroForm />

                        <Flex justify={"center"} p="10px" mt="12px" gap="2px">
                            <Box fontWeight={"600"} textAlign={"center"}>
                                {" "}
                                Find the right home faster:
                                <AuthModal statuses="signup">
                                    <Box
                                        as="span"
                                        textDecor={"underline"}
                                        color="#1876db"
                                    >
                                        {" "}
                                        sign up
                                    </Box>
                                </AuthModal>{" "}
                                or{" "}
                                <AuthModal>
                                    <Box
                                        as="span"
                                        textDecor={"underline"}
                                        color="#1876db"
                                    >
                                        {" "}
                                        sign in
                                    </Box>
                                </AuthModal>
                            </Box>
                        </Flex>
                    </Container>
                </Box>
                <picture>
                    <source
                        media="(max-width: 768px)"
                        srcSet={"/img/hero.webp"}
                        type="image/webp"
                    />
                    <source
                        media="(max-width: 768px)"
                        srcSet={"/img/hero.webp"}
                    />
                    <source
                        media="(max-width: 1024px)"
                        srcSet={"/img/hero.webp"}
                        type="image/webp"
                    />
                    <source
                        media="(max-width: 1024px)"
                        srcSet={"/img/hero.webp"}
                    />
                    <source srcSet={"/img/hero.webp"} type="image/webp" />
                    <Image alt="" className="cabmPh" src={"/img/hero.webp"} />
                </picture>
            </Box>
        </>
    );
};

export default Hero;
