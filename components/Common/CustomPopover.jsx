import {
    PopoverContent,
    PopoverTrigger,
    Button,
    Popover,
    PopoverHeader,
    PopoverArrow,
    PopoverCloseButton,
    PopoverBody,
} from "@chakra-ui/react";
import React from "react";

const CustomPopover = ({ children, content }) => {
    return (
        <Popover placement="top">
            <PopoverTrigger>{children}</PopoverTrigger>
            <PopoverContent
                maxW="190px"
                border="1px solid rgb(230, 230, 230)"
                bgColor="white"
                rounded="3px"
                zIndex="2000"
                boxShadow={"rgba(0, 0, 0, 0.05) 1px 2px 5px 0px"}
                p="16px 18px 20px"
                _active={{}}
                _hover={{}}
                _focusVisible={{}}
                outline={"none"}
            >
                <PopoverArrow bg="white" />

                <PopoverBody
                    fontSize={"12px"}
                    color="rgb(26, 31, 44)"
                    textAlign={"center"}
                    fontWeight="400"
                    inset={"auto auto calc(100% + 12px) 50%"}
                    lineHeight={"16px"}
                >
                    {content}
                </PopoverBody>
            </PopoverContent>
        </Popover>
    );
};

export default CustomPopover;
