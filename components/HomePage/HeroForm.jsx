import { Box, Button, Flex } from "@chakra-ui/react";
import React, { useState } from "react";
import BuyForm from "./Form/BuyForm";

const HeroForm = () => {
    const [chooseBtn, setChooseBtn] = useState(1);

    return (
        <Box
            bgColor="white"
            boxShadow={"0px 8px 24px rgba(0,0,0,0.16)"}
            maxW="890px"
            padding={"16px"}
            my="6px"
            mx="auto"
        >
            <Flex flexDir={["column", null, "row"]}>
                <Flex
                    bgColor="#F5F5F5"
                    border={"1px solid #E6E6E6"}
                    mx="auto"
                    maxW={["201px", null, "106px"]}
                    w="100%"
                    flexDir={["row", null, "column"]}
                    p="6px"
                    rounded="4px"
                    gap="4px"
                    maxH="fit-content"
                >
                    <Button
                        _hover={{}}
                        h="34px"
                        w="100%"
                        className={chooseBtn === 1 ? "" : "bvsuQJ"}
                        bg={chooseBtn === 1 ? "#032765" : "transparent"}
                        fontSize="16px"
                        color={chooseBtn === 1 ? "white" : "#1A1F2C"}
                        rounded="4px"
                        onClick={() => setChooseBtn(1)}
                    >
                        Rent
                    </Button>
                    <Button
                        _hover={{}}
                        w="100%"
                        h="34px"
                        className={chooseBtn === 2 ? "" : "bvsuQJ"}
                        bg={chooseBtn === 2 ? "#032765" : "transparent"}
                        fontSize="16px"
                        color={chooseBtn === 2 ? "white" : "#1A1F2C"}
                        rounded="4px"
                        onClick={() => setChooseBtn(2)}
                    >
                        Buy
                    </Button>
                </Flex>

                <Box py={["16px", "0px"]} w="100%">
                    <BuyForm />
                </Box>
            </Flex>
        </Box>
    );
};

export default HeroForm;
