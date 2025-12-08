import React, { useState, useEffect } from "react";
import { Link } from "@chakra-ui/next-js";
import { Box, Flex, Icon, Image, Input } from "@chakra-ui/react";

import MobileNav from "./MobileNav";
import Container from "@/Layouts/Container";
import { FaMagnifyingGlass } from "react-icons/fa6";
import AuthModal from "./AuthModal";

const NavBar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 9);
            // if (window.scrollY < 9) setIsScrolled(false);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const navData = [
        { link: "#", name: "RENT" },
        { link: "#", name: "BUY" },
        { link: "#", name: "SELL" },
        { link: "#", name: "BUILDINGS" },
        { link: "#", name: "RESOURCES" },
        { link: "#", name: "BLOG" },
    ];

    return (
        <Box>
            <Container>
                <Box
                    // maxW="100%"
                    w="100%"
                    bgColor={"white"}
                    mx={"auto"}
                    // boxShadow="0 10px 30px rgba(0, 0, 0, 0.1)"
                    // className="upper"
                    zIndex={["2000", null, "1000"]}
                    // pos={[`relative`, `${"fixed"}`]}
                    // top={["0px", null, isScrolled ? "0rem" : "2.5rem"]}
                    pos={[`${"fixed"}`]}
                    top="0"
                    left={"50%"}
                    transform={"translateX(-50%)"}
                    // h="5rem"
                    borderBottom={"1px"}
                    borderBottomColor={"rgb(230, 230, 230)"}
                >
                    <TopBar />
                    <Flex
                        h="100%"
                        maxW={"1376px"}
                        w="100%"
                        justify={"space-between"}
                        padding={["0px 1rem"]}
                        mx={"auto"}
                        alignItems={"center"}
                        bgColor={isScrolled ? "white" : "white"}
                        display={["none", null, "flex"]}
                    >
                        <Flex align={"center"} gap="1rem">
                            <Flex display={["none", null, "flex"]}>
                                {navData?.map((item, i) => (
                                    <Box key={i} px="18px">
                                        <Link
                                            href={item.link}
                                            fontWeight={"700"}
                                            fontSize={"0.8rem"}
                                            color="rgb(26, 31, 44)"
                                            // h="50px"
                                            textTransform={"uppercase"}
                                            borderBottom={"2px"}
                                            borderBottomColor={"transparent"}
                                            _hover={{
                                                textDecor: "none",
                                                color: "#066efd",
                                                borderBottomColor: "#1876db",
                                            }}
                                            display="inline-block"
                                            py={["15px"]}
                                        >
                                            {item.name}
                                        </Link>
                                    </Box>
                                ))}
                            </Flex>
                        </Flex>

                        {/* Input form */}

                        <Box pos="relative" maxW="300px" w="100%">
                            <Input
                                fontSize={"14px"}
                                fontWeight={"300"}
                                placeholder="e.g. address, building, agent"
                                type="text"
                                border="1px"
                                borderColor="rgb(230, 230, 230)"
                                rounded="14px"
                                hover={{}}
                                _focusVisible={{}}
                                _focus={{}}
                                height={"auto"}
                                p="3px 40px 3px 18px"
                            />
                            <Icon
                                as={FaMagnifyingGlass}
                                pos="absolute"
                                top="50%"
                                right="20px"
                                transform={"translateY(-50%)"}
                            />
                        </Box>
                    </Flex>
                </Box>
            </Container>
        </Box>
    );
};

export default NavBar;

export const TopBar = () => {
    return (
        <Box bgColor={"rgb(3, 39, 101)"} pos={"relative"}>
            <Container>
                <Flex align="center" h="50px">
                    <Flex
                        gap="1.5rem"
                        display={["flex", null, "none"]}
                        w="100%"
                    >
                        <MobileNav />
                    </Flex>
                    {/* Logo */}
                    <Link
                        href={"/"}
                        w="100%"
                        textAlign={["center", null, "left"]}
                    >
                        <Image
                            src={"/img/logo.svg"}
                            alt={"logo"}
                            w="120px"
                            display={"inline-block"}
                            h="26px"
                            verticalAlign={"middle"}
                            // objectFit={"cover"}
                        />
                    </Link>

                    <Flex
                        w="100%"
                        maxW={["100%", null, null, "281px"]}
                        align="center"
                        flexShrink={["unset", null, null, 0]}
                        color={"white"}
                        fontSize={"14px"}
                        gap="40px"
                        opacity={["0", null, "1"]}
                        justify={"flex-end"}
                    >
                        <Link href="#" display={["none", null, "flex"]}>
                            {" "}
                            Advertise
                        </Link>
                        <Flex gap="3px">
                            <AuthModal statuses="signup">
                                {" "}
                                <Box
                                    as="span"
                                    textDecor={"underline"}
                                    color="white"
                                >
                                    {" "}
                                    Sign up
                                </Box>
                            </AuthModal>{" "}
                            /{" "}
                            <AuthModal>
                                <Box
                                    as="span"
                                    textDecor={"underline"}
                                    color="white"
                                >
                                    {" "}
                                    Sign in
                                </Box>
                            </AuthModal>
                        </Flex>
                    </Flex>
                </Flex>
            </Container>
        </Box>
    );
};
