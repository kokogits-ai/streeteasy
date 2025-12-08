import { Box, Text, Flex, Image } from "@chakra-ui/react";
import React from "react";

const SellYourHouse = () => {
    return (
        <Box pb="56px">
            <Box p="0px 0px 32px 0px">
                <Box
                    maxW="465px"
                    mx="auto"
                    borderBottom="1px solid rgb(230, 230, 230)"
                    pb="32px"
                >
                    <Text textAlign={"center"} fontWeight="600">
                        Want to rent or sell your home yourself?
                    </Text>
                    <Flex
                        mt="16px"
                        justify="center"
                        gap="16px"
                        flexDir={["column", "row"]}
                        align="center"
                    >
                        <button className="hxngAx">FOR RENT BY OWNER</button>
                        <button className="hxngAx">FOR SALE BY OWNER</button>
                    </Flex>
                </Box>
            </Box>

            <Box>
                <Box>
                    <Image
                        src="/img/zi.svg"
                        alt="zi logo"
                        display="block"
                        mx="auto"
                        w="149px"
                    />
                </Box>

                <Text
                    color="rgb(98, 100, 106)"
                    fontSize={"16px"}
                    textAlign={"center"}
                    mt="16px"
                >
                    A Zillow Brand built for NYC
                </Text>
            </Box>
        </Box>
    );
};

export default SellYourHouse;
