import {
    Box,
    Button,
    Flex,
    FormControl,
    FormLabel,
    Icon,
    Input,
    Select,
    Text,
} from "@chakra-ui/react";
import React from "react";
import { BsSearch } from "react-icons/bs";
import { FaLocationDot } from "react-icons/fa6";

const BuyForm = () => {
    return (
        <Flex flexDir={["column", null, "row"]} w="100%" align="center">
            <FormControl
                id="clientName"
                maxW={["100%", null, "302px"]}
                px={["0px", "16px"]}
                borderRight={["none", "1px solid #E6E6E6"]}
                mt={["4px", null, "0px"]}
            >
                <FormLabel
                    fontSize="12px"
                    color="#1A1F2C"
                    fontWeight={"700"}
                    m={["0", null, "0"]}
                >
                    LOCATION
                </FormLabel>
                <Box pos="relative">
                    <Input
                        _hover={{}}
                        _focus={{ borderColor: "black" }}
                        _focusVisible={{}}
                        _focusWithin={{}}
                        fontSize="14px"
                        placeholder="Enter your name"
                        rounded="0rem"
                        type="text"
                        pl="24px"
                        border="1px solid black"
                        value="Choose neighborhoods or boroughs"
                    />

                    <Icon
                        as={FaLocationDot}
                        color="#1876db"
                        fontSize="12px"
                        pos="absolute"
                        top="50%"
                        transform={"translateY(-50%)"}
                        left="10px"
                    />
                </Box>
            </FormControl>

            <Flex pt="15px" gap="10px" mb="16px" w="100%" px={["0px", "16px"]}>
                <FormControl id="clientName" w="100%">
                    <FormLabel
                        fontSize="12px"
                        color="#1A1F2C"
                        fontWeight={"700"}
                        m="0"
                    >
                        MINIMUM PRICE
                    </FormLabel>

                    <Select
                        rounded="0rem"
                        p="0"
                        color=""
                        border="1px solid #949494"
                        _focus={{}}
                        _focusVisible={{}}
                        w="100%"
                    >
                        <option>Min</option>
                    </Select>
                </FormControl>{" "}
                <FormControl id="clientName" w="100%">
                    <FormLabel
                        fontSize="12px"
                        color="#1A1F2C"
                        fontWeight={"700"}
                        m="0"
                    >
                        MAXIMUM PRICE
                    </FormLabel>

                    <Select
                        rounded="0rem"
                        p="0"
                        border="1px solid #949494"
                        _focus={{}}
                        w="100%"
                    >
                        <option>Max</option>
                    </Select>
                </FormControl>
            </Flex>

            {/* <Flex align="center" justify="center"> */}
            <Button
                _focus={{}}
                _focusVisible={{}}
                _hover={{}}
                h={["48px", null, "66px"]}
                minW="64px"
                w="100%"
                maxW={["198px", null, "64px"]}
                rounded={"0px"}
                bgColor="#066efd"
                color="white"
                mt={["20px", null, "0px"]}
            >
                <Icon
                    as={BsSearch}
                    boxSize={["12px", null, "24px"]}
                    mr={["8px", null, "none"]}
                />
                <Text as="span" display={["inline", null, "none"]} className="">
                    Search
                </Text>
            </Button>
            {/* </Flex> */}
        </Flex>
    );
};

export default BuyForm;
