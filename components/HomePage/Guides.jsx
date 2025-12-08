import Container from "@/Layouts/Container";
import { Box, Image, Link, SimpleGrid, Text } from "@chakra-ui/react";
import React from "react";

const Guides = () => {
    return (
        <Box p={["0px 0px 30px", "30px 48px"]}>
            <Container>
                <Text fontWeight={300} fontSize="28px" textAlign={"center"}>
                    {" "}
                    Guides to show you the way
                </Text>
                <Box p="39px 0px 20px">
                    <SimpleGrid
                        columns={[1, null, 3]}
                        spacingX={["24px"]}
                        spacingY={["52px"]}
                    >
                        {[
                            {
                                id: 1,
                                label: "Renting in NYC: The Ultimate Guide",
                                imgUrl: "/img/r_1.svg",
                            },
                            {
                                id: 2,
                                label: "How to Buy a Home in NYC",
                                imgUrl: "/img/r_2.svg",
                            },
                            {
                                id: 3,
                                label: "The NYC Home Sellers’ Guide",
                                imgUrl: "/img/r_3.svg",
                            },
                        ].map((item) => {
                            return (
                                <Box
                                    key={item?.id}
                                    border={"1px solid rgb(230, 230, 230)"}
                                    p="0px 15px 16px"
                                >
                                    <Box class="btAKvu">
                                        <Image
                                            alt="Renting in NYC"
                                            src={item?.imgUrl}
                                        />
                                    </Box>
                                    <Text
                                        textAlign={"center"}
                                        color="rgb(24, 118, 219)"
                                        fontWeight={600}
                                        pb="12px"
                                    >
                                        {item?.label}
                                    </Text>
                                </Box>
                            );
                        })}
                    </SimpleGrid>
                </Box>
                <Box mt="20px">
                    <Text textAlign={"center"} fontSize={"12px"}>
                        Find more articles in{" "}
                        <Link
                            href="#"
                            color="rgb(24, 118, 219)"
                            textDecor={"underline"}
                        >
                            StreetEasy Reads.
                        </Link>
                    </Text>
                </Box>
            </Container>
        </Box>
    );
};

export default Guides;
