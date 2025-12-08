import Container from "@/Layouts/Container";
import { Box, Flex, Link, Text, Icon, Image } from "@chakra-ui/react";
import React from "react";
import { FaFacebookF } from "react-icons/fa";
import { FaLinkedinIn, FaTiktok, FaTwitter } from "react-icons/fa6";
import { BsInstagram } from "react-icons/bs";

const Socials = () => {
    const socialIcon = [
        { id: 1, icon: FaFacebookF, href: "#" },
        { id: 2, icon: FaLinkedinIn, href: "#" },
        { id: 3, icon: FaTwitter, href: "#" },
        { id: 4, icon: BsInstagram, href: "#" },
        { id: 5, icon: FaTiktok, href: "#" },
    ];
    return (
        <Box p={["48px 24px", null, "48px 40px 56px"]}>
            <Container>
                <Box color="rgb(26, 31, 44)" textAlign={"center"}>
                    <Text fontSize={"12px"} fontWeight={"700"}>
                        FOLLOW STREETEASY FOR UPDATES
                    </Text>
                </Box>

                <Flex
                    p="40px 0px 50px"
                    gap="40px"
                    align="center"
                    justify={"center"}
                >
                    {socialIcon?.map((item) => {
                        return (
                            <Link href="" key={item}>
                                <Icon
                                    as={item?.icon}
                                    boxSize={"26px"}
                                    color="#1876DB"
                                />
                            </Link>
                        );
                    })}
                </Flex>
                <Flex
                    mx="auto"
                    h="1px"
                    bgColor="rgb(230, 230, 230)"
                    w="100%"
                    maxW="506px"
                ></Flex>

                <Box p="50px 0px 16px">
                    <Image
                        src="/img/east.svg"
                        alt="east logo"
                        display="block"
                        mx="auto"
                    />
                </Box>
                <Text
                    textAlign={"center"}
                    fontSize={"18px"}
                    color="rgb(26, 31, 44)"
                    fontWeight={300}
                >
                    Buy or rent your Hamptons dream home
                </Text>
            </Container>
        </Box>
    );
};

export default Socials;
