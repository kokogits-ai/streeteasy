import Container from "@/Layouts/Container";
import { Box, Button, Link, SimpleGrid, Text } from "@chakra-ui/react";
import React from "react";
import CustomPopover from "../Common/CustomPopover";
import SellYourHouse from "./SellYourHouse";

const ProductDetails = () => {
    const data = [
        {
            id: 1,
            title: "Rent a NYC apartment",
            btnText: "SEARCH RENTALS",
            popOverText: "most comprehensive",
            firstText: "Shop the city’s ",
            lastText: " listings, filtering for the features you want most.",
            popOverContent:
                "StreetEasy and Zillow are considered to have the most comprehensive listings in NYC by New Yorkers over any other real estate platform, according to a survey conducted by YouGov in Q4 2023 among a representative sample audience of renters across 89 NYC zip codes.",
        },
        {
            id: 2,
            title: "Buy with confidence",
            btnText: "SEARCH SALES",
            firstText: "Find your NYC dream home and match with an ",
            popOverText: "Expert Agent",
            lastText: " who can help you navigate the buying process. ",
            popOverContent:
                "Experts are licensed real estate agents from partner brokerages with verified experience in the areas you’re searching. StreetEasy earns a referral fee from Experts’ transactions, at no cost to you.",
        },
        {
            id: 3,
            title: "Sell your home successfully",
            firstText:
                "Track its estimated value, and match with a trusted agent from our ",
            popOverText: "Experts network",
            lastText: "when it’s time to list.",
            popOverContent:
                "Experts are licensed real estate agents from partner brokerages with verified experience in the areas you’re searching. StreetEasy earns a referral fee from Experts’ transactions, at no cost to you.",
            btnText: "SEE SELLER TOOLS",
        },
    ];
    return (
        <Box>
            <Box bgColor="rgb(3, 39, 101)" p="12px" textAlign={"center"}>
                <Container>
                    <Text color="white" fontWeight={600}>
                        Fair Housing in NYC:{" "}
                        <Link href="#" _hover={{}} textDecor={"underline"}>
                            Learn more and understand your rights.
                        </Link>
                    </Text>
                </Container>
            </Box>
            <Container>
                <Box p={["80px 0px 56px 0px", "80px 38px 56px 38px"]}>
                    <SimpleGrid columns={[1, null, 3]} gap="24px">
                        {data?.map(
                            ({
                                id,
                                title,
                                btnText,
                                firstText,
                                lastText,
                                popOverText,
                                popOverContent,
                            }) => {
                                return (
                                    <Box
                                        pos="relative"
                                        key={id}
                                        borderTop={"2px solid rgb(5, 109, 255)"}
                                        boxShadow={
                                            "rgba(0, 0, 0, 0.08) 0px 2px 8px"
                                        }
                                        maxW="420px"
                                        bgColor={"white"}
                                    >
                                        <Box
                                            p="36px 30px 30px 46px"
                                            minH="306px"
                                        >
                                            <Text
                                                color={"rgb(26, 31, 44)"}
                                                fontSize="32px"
                                                as="h2"
                                                fontWeight={"300"}
                                                textAlign={"center"}
                                            >
                                                {title}
                                            </Text>

                                            <Box
                                                mt="16px"
                                                color="rgb(26, 31, 44)"
                                                fontSize="22px"
                                                textAlign={"center"}
                                                fontWeight={"300"}
                                                lineHeight={"32px"}
                                            >
                                                {firstText}{" "}
                                                <CustomPopover
                                                    content={popOverContent}
                                                >
                                                    <Text
                                                        cursor={"pointer"}
                                                        as="span"
                                                        borderBottom={
                                                            "2px dashed rgb(24, 118, 219)"
                                                        }
                                                    >
                                                        {popOverText}
                                                    </Text>
                                                </CustomPopover>{" "}
                                                {lastText}
                                            </Box>
                                        </Box>

                                        <Box minH="104px"></Box>
                                        <Box
                                            pos="absolute"
                                            bottom={0}
                                            bgColor={"rgb(230, 251, 255)"}
                                            mt="32px"
                                            py="32px"
                                            w="100%"
                                        >
                                            <Button
                                                border="1px solid rgb(24, 118, 219)"
                                                fontSize={"12px"}
                                                height="40px"
                                                color="white"
                                                bgColor="rgb(24, 118, 219)"
                                                textTransform={"uppercase"}
                                                px="24px"
                                                rounded={"0px"}
                                                mx="auto"
                                                display={"block"}
                                                _hover={{ opacity: ".8" }}
                                                _focus={{}}
                                                _active={{}}
                                            >
                                                {btnText}
                                            </Button>
                                        </Box>
                                    </Box>
                                );
                            }
                        )}
                    </SimpleGrid>
                </Box>

                <Box>
                    <SellYourHouse />
                </Box>
            </Container>
        </Box>
    );
};

export default ProductDetails;
