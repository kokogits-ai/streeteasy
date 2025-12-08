import Container from "@/Layouts/Container";
import { Box, Flex, Icon, Link, Text } from "@chakra-ui/react";
import React from "react";
import { FaBriefcase } from "react-icons/fa";

const Professionnal = () => {
    return (
        <Box p={["40px 0px 48px", "40px 48px 48px"]} bgColor={"#032765"}>
            <Container>
                <Box color="white" textAlign={"center"}>
                    <Box>
                        <Icon as={FaBriefcase} boxSize="24px" />
                    </Box>
                    <Text
                        fontSize={["28px", null, "32px"]}
                        fontWeight={300}
                        p="3px 0px 5px"
                    >
                        Are you a real estate professional?
                    </Text>

                    <Box>
                        <Text fontSize={"18px"} fontWeight={300}>
                            Sign in to access StreetEasy, or{" "}
                            <Link
                                href="#"
                                textDecor={"underline"}
                                textUnderlineOffset={"3px"}
                                fontWeight={"500"}
                            >
                                learn how we can help grow your business.
                            </Link>
                        </Text>

                        <Flex mt="24px" align="center">
                            <button type="submit" className="jNisFO  iJYHYw">
                                Sign In
                            </button>
                        </Flex>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default Professionnal;
