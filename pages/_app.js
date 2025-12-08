import { fonts } from "@/lib/fonts";
import { theme } from "@/lib/theme";
import "@/styles/globals.css";
import { CSSReset, ChakraProvider } from "@chakra-ui/react";

export default function App({ Component, pageProps }) {
    return (
        <>
            <style jsx global>
                {`
                    :root {
                        --font-rubik: ${fonts.roboto.style.fontFamily};
                    }
                `}
            </style>
            <ChakraProvider theme={theme}>
                <CSSReset />
                <Component {...pageProps} />
            </ChakraProvider>
        </>
    );
}
