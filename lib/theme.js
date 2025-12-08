/* theme.ts */
import { extendTheme } from "@chakra-ui/react";
const colors = {
    primary: "#ffba00",
    rgba_1: "linear-gradient(90deg, rgb(255, 186, 0) 0%, rgb(255, 108, 0) 100%)",
    rgba_2: "rgb(119, 119, 119)",

    secondary: "#f8f8f8",
    light_1: "#eeeeee",
    light_2: "#cccccc",
    light_3: "#777777",
    light_4: "#dddddd",
    light_5: "#555",
    light_6: "#e5ecee",
    light_7: "#222",

    dark: "rgb(34, 34, 34)",
    // blueColor
    blue_1: "#428bfa",
    blue_2: "#202334",
    blue_3: "#161824",
    // Gray shades
    gray_1: "#8b8d9b",
    // pink
    status_1: "#fd427c",
    status_2: "#29db2d",
};

export const theme = extendTheme({
    colors,
    // fonts: {
    //     heading: "var(--font-rubik)",
    //     body: "var(--font-rubik)",
    // },
});
