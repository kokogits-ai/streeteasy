import Container from "@/Layouts/Container";
import { Box, Text, Flex, Image, Link } from "@chakra-ui/react";
import React from "react";

const Nyc = () => {
    return (
        <Box p={["40px 0px", "40px 48px"]} bgColor={"#f5f5f5"}>
            <Container>
                <Box>
                    <Text
                        textAlign={"center"}
                        fontSize={["32px", null, "40px"]}
                        fontWeight={300}
                    >
                        NYC moves quickly. Take the StreetEasy app with you.
                    </Text>
                </Box>

                <Box py="40px">
                    <Flex
                        align="center"
                        justify={"center"}
                        gap="16px"
                        flexDir={["column", null, "row"]}
                    >
                        <Link href="#">
                            <Image
                                alt="get on applestore"
                                loading="lazy"
                                src={"/img/a_1.svg"}
                                maxW="153px"
                                className="styled__Img-sc-1nnciz0-2 ikqItb"
                            />
                        </Link>

                        <Link href="#">
                            <Image
                                alt="get on playstore"
                                loading="lazy"
                                src={"/img/a_2.svg"}
                                maxW="153px"
                            />
                        </Link>
                    </Flex>
                </Box>
            </Container>
        </Box>
    );
};

export default Nyc;
