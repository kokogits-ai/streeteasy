import React from "react";
import {
    Drawer,
    DrawerBody,
    DrawerFooter,
    DrawerHeader,
    DrawerOverlay,
    DrawerContent,
    DrawerCloseButton,
    Button,
    Icon,
    useDisclosure,
    Flex,
    Image,
    Divider,
    Box,
    Text,
    Stack,
    Link,
    Input,
} from "@chakra-ui/react";
import { HiMiniBars3BottomRight } from "react-icons/hi2";
import { CgChevronRight } from "react-icons/cg";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { LiaTimesSolid } from "react-icons/lia";
import AuthModal from "./AuthModal";

const MobileNav = () => {
    const { isOpen, onOpen, onClose } = useDisclosure();
    const btnRef = React.useRef();
    const navData = [
        { link: "#", name: "Rent" },
        { link: "#", name: "Buy" },
        { link: "#", name: "Sell", children: [""] },
        { link: "#", name: "Buildings" },
        { link: "#", name: "Resources", children: [""] },
    ];
    return (
        <>
            <Icon
                as={isOpen ? LiaTimesSolid : HiMiniBars3BottomRight}
                onClick={isOpen ? onClose : onOpen}
                cursor={"pointer"}
                // href={btnRef}
                color="white"
                boxSize={"1.5rem"}
            />

            <Drawer
                isOpen={isOpen}
                placement="left"
                onClose={onClose}
                finalFocusRef={btnRef}
                autoFocus={false}
            >
                <DrawerOverlay />
                <DrawerContent>
                    <Box h="50px" mb="20px"></Box>
                    <DrawerBody px="0">
                        <Box px="4">
                            <Box pos="relative">
                                <Input
                                    w="100%"
                                    fontSize={"16px"}
                                    fontWeight={"300"}
                                    placeholder="Search"
                                    type="text"
                                    border="1px"
                                    borderColor="rgb(230, 230, 230)"
                                    rounded="20px"
                                    hover={{}}
                                    _focusVisible={{}}
                                    _focus={{}}
                                    height={"40px"}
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
                        </Box>
                        <Stack spacing="0px" onClick={onClose} py="15px">
                            {navData.map((item, i) => {
                                return (
                                    <Link
                                        href={item.link}
                                        key={i}
                                        display="flex"
                                        color={"rgb(26, 31, 44)"}
                                        alignItems={"center"}
                                        justifyContent={"space-between"}
                                        borderBottom={"1px"}
                                        borderBottomColor={"rgb(230, 230, 230)"}
                                        px="20px"
                                        py="15px"
                                        _hover={{}}
                                        fontWeight={500}
                                        fontSize={"20px"}
                                    >
                                        <Text textTransform={"capitalize"}>
                                            {" "}
                                            {item.name}{" "}
                                        </Text>
                                        {item?.children && (
                                            <Icon
                                                as={CgChevronRight}
                                                boxSize="1.4rem"
                                            />
                                        )}
                                    </Link>
                                );
                            })}

                            <Box mt="20px">
                                <Flex>
                                    <Flex
                                        gap="3px"
                                        px="18px"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                        }}
                                    >
                                        <AuthModal statuses="signup">
                                            {" "}
                                            <Box
                                                as="span"
                                                textDecor={"underline"}
                                                color="rgb(24, 118, 219)"
                                                fontWeight={"700"}
                                                fontSize={"0.8rem"}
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
                                                color="rgb(24, 118, 219)"
                                                fontWeight={"700"}
                                                fontSize={"0.8rem"}
                                            >
                                                {" "}
                                                Sign in
                                            </Box>
                                        </AuthModal>
                                    </Flex>
                                </Flex>
                            </Box>
                        </Stack>
                    </DrawerBody>
                </DrawerContent>
            </Drawer>
        </>
    );
};

export default MobileNav;
