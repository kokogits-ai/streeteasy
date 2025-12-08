import Container from "@/Layouts/Container";
import {
    Box,
    Button,
    Divider,
    Flex,
    Icon,
    Image,
    Input,
    SimpleGrid,
    Text,
} from "@chakra-ui/react";
import Link from "next/link";
import React from "react";
import { FiSend } from "react-icons/fi";

const Footer = () => {
    return (
        <Box bgColor={"dark"} pt="3rem">
            <Container>
                <SimpleGrid columns={[1, 2, 3]} spacing="2rem" color="white">
                    <Box>
                        <Text fontSize={"1.1rem"} fontWeight={600}>
                            About Us
                        </Text>
                        <Text color="rgba_2" mt="1.5rem">
                            Lorem ipsum dolor sit amet, consectetur adipisicing
                            elit, sed do eiusmod tempor incididunt ut labore
                            dolore magna aliqua.
                        </Text>
                    </Box>
                    <Box>
                        <Text fontSize={"1.1rem"} fontWeight={600}>
                            Newsletter
                        </Text>

                        <Text fontSize={"14px"} color={"rgba_2"} mt="1.28rem">
                            Stay update with our latest
                        </Text>
                        <Box pos="relative" mt="1rem">
                            <form>
                                <Input
                                    type="email"
                                    bgColor={"white"}
                                    placeholder="Enter Email"
                                    px="6px"
                                    rounded="0px"
                                    fontSize=".9rem"
                                    pl="1.25rem"
                                    color="black"
                                    _focusVisible={{}}
                                />

                                <Flex
                                    top="50%"
                                    right="0"
                                    transform={"translateY(-50%)"}
                                    pos="absolute"
                                    w="38.99px"
                                    h="100%"
                                    bg="rgba_1"
                                    align={"center"}
                                    justify={"center"}
                                    as="button"
                                >
                                    <Icon as={FiSend} color="white" />
                                </Flex>
                            </form>
                        </Box>
                    </Box>{" "}
                    <Box>
                        <Text fontSize={"1.1rem"} fontWeight={600} mb="1.9rem">
                            Instragram Feed
                        </Text>

                        <SimpleGrid columns={[3]} spacing={"1rem"}>
                            {[6, 7, 8].map((item) => {
                                return (
                                    <Link href="#" key={item}>
                                        <Image
                                            src="/images/custom.jpg"
                                            alt="imag"
                                        />
                                    </Link>
                                );
                            })}
                        </SimpleGrid>
                    </Box>
                </SimpleGrid>
                <Divider mb="1.8rem" mt="4rem" />
                <Text
                    color="white"
                    fontSize={".9rem"}
                    textAlign={"center"}
                    pb="1rem"
                >
                    Copyright ©2024 All rights reserved
                </Text>
            </Container>
        </Box>
    );
};

export default Footer;
