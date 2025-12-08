import { Box, Button, Flex, Link, Stack, Text } from "@chakra-ui/react";
import React, { useState } from "react";
import { footerData } from "./OtherLinks";

const MobileFooter = () => {
    const [showNav, setShowNav] = useState(false);
    return (
        <>
            {/* display={["none", null, "flex"]} */}
            <Button
                mx="auto"
                display={showNav ? "none" : ["block", null, "none"]}
                bg="transparent"
                rounded="0px"
                border={"1px solid rgb(255, 255, 255)"}
                h="40px"
                color="white"
                _hover={{}}
                fontSize={"12px"}
                minW="160px"
                px="24px"
                mb="29px"
                onClick={() => setShowNav(!showNav)}
            >
                <span aria-hidden="true">+&nbsp;&nbsp;</span>show nyc
                neighborhoods
            </Button>

            {showNav && (
                <Flex
                    w="100%"
                    flexWrap={"wrap"}
                    align="center"
                    justify={["center", null, "flex-start"]}
                >
                    {footerData?.map((item) => {
                        return (
                            <Box
                                mxW="1095px"
                                key={item?.id}
                                mb="52px"
                                w="100%"
                                minW={["188px"]}
                                maxW={["188px", "228px"]}
                            >
                                <Text
                                    fontSize={"12px"}
                                    fontWeight={700}
                                    color="white"
                                >
                                    {item?.title}
                                </Text>

                                <Flex
                                    flexDir={["row", "column"]}
                                    color="white"
                                    gap={"12px"}
                                >
                                    <Stack w="100%">
                                        {item?.children
                                            ?.slice(0, 5)
                                            ?.map((item) => {
                                                return (
                                                    <Link
                                                        key={item?.id}
                                                        href=""
                                                        fontSize={"12px"}
                                                    >
                                                        {item?.title}
                                                    </Link>
                                                );
                                            })}
                                    </Stack>

                                    <Stack w="100%">
                                        {item?.children
                                            ?.slice(5, item?.children?.length)
                                            ?.map((item) => {
                                                return (
                                                    <Link
                                                        key={item?.id}
                                                        href=""
                                                        fontSize={"12px"}
                                                    >
                                                        {item?.title}
                                                    </Link>
                                                );
                                            })}
                                    </Stack>
                                </Flex>
                            </Box>
                        );
                    })}
                </Flex>
            )}
        </>
    );
};

export default MobileFooter;
