import React from "react";

import {
    Box,
    Center,
    Heading,
    Text,
    Stack,
    Avatar,
    useColorModeValue,
    Image,
    SimpleGrid,
} from "@chakra-ui/react";
import Container from "@/Layouts/Container";

const MasterMarket = () => {
    return (
        <Box p={["64px 0px", "64px  48px 0px "]}>
            <Container>
                <Box>
                    <Text
                        fontSize={["32px", "40px"]}
                        color="rgb(26, 31, 44)"
                        fontWeight={300}
                        textAlign={"center"}
                    >
                        Master the market with helpful content
                    </Text>
                </Box>

                <Box my="29px">
                    <SimpleGrid columns={[1, null, 3]} gap="24px">
                        {[
                            {
                                id: 1,
                                img: "/img/m_1.png",
                                title: "NYC neighborhood guides",
                                des: "Like it busy? Quiet? Close to the park? Find the right corner of NYC for you.",
                            },
                            {
                                id: 2,
                                img: "/img/m_2.png",
                                title: "Housing market data",
                                des: "Read the latest market trends, or dive into prices and data across the five boroughs.",
                            },
                            {
                                id: 3,
                                img: "/img/m_3.png",
                                title: "Hand-curated listings",
                                des: "See editors’ picks for the top rentals and sales available now — and more.",
                            },
                        ].map((item) => {
                            return (
                                <Center py={6} key={item} cursor="pointer">
                                    <Box
                                        w={"full"}
                                        boxShadow={
                                            "rgba(0, 0, 0, 0.08) 0px 2px 8px"
                                        }
                                        border="1px solid rgb(230, 230, 230)"
                                        p={6}
                                        overflow={"hidden"}
                                    >
                                        <Box
                                            h={"210px"}
                                            overflow={"hidden"}
                                            bg={"gray.100"}
                                            mt={-6}
                                            mx={-6}
                                            mb={6}
                                            pos={"relative"}
                                        >
                                            <Image
                                                src={item?.img}
                                                objectFit={"cover"}
                                                alt="Example"
                                                w="100%"
                                                h="100%"
                                            />
                                        </Box>
                                        <Stack>
                                            <Text
                                                color={"rgb(24, 118, 219)"}
                                                fontWeight={300}
                                                fontSize={"22px"}
                                                textAlign={"center"}
                                            >
                                                {item?.title}
                                            </Text>

                                            <Text
                                                fontSize="18px"
                                                lineHeight={"26px"}
                                                textAlign={"center"}
                                                fontWeight="300"
                                            >
                                                {item?.des}
                                            </Text>
                                        </Stack>
                                    </Box>
                                </Center>
                            );
                        })}
                    </SimpleGrid>
                </Box>
            </Container>
        </Box>
    );
};

export default MasterMarket;
