/* eslint-disable react/no-unescaped-entities */
import { Box, Text, Link } from "@chakra-ui/react";
import CodeForm from "./CodeForm";

const EnterCode = ({ userEmail, setStep }) => {
  return (
    <Box mt="24px">
      <CodeForm
        onSuccess={() => setStep("success")}
      />

      <Text fontSize="14px" textAlign="center" mt="16px">
        Didn't get a code?{" "}
        <Link href="#" color="#1876db">
          Resend code
        </Link>
      </Text>

      <Box textAlign="center" fontSize="14px" mt="16px">
        Prefer to use your password?{" "}
        <Link onClick={() => setStep("password")} fontWeight="700" color="#1876db">
          ENTER YOUR PASSWORD
        </Link>
      </Box>
    </Box>
  );
};

export default EnterCode;
