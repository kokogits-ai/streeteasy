import { Box } from "@chakra-ui/react";
import React from "react";

const Container = ({ children, ...props }) => {
    return (
        <Box maxW="1376px" mx={"auto"} px={["1rem", "32px"]} {...props}>
            {children}
        </Box>
    );
};

export default Container;
