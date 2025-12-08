import { Button, Input, VStack } from "@chakra-ui/react";
import { useState } from "react";

const AuthForm = ({ setUserEmail, setStep }) => {
  const [email, setEmail] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    if (!email) return;

    setUserEmail(email.trim());
    setStep("password");
  };

  return (
    <form onSubmit={handleSubmit}>
      <VStack mt="24px" spacing={4}>
        <Input
          placeholder="Enter your email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          type="email"
          required
        />
        <Button type="submit" w="100%" colorScheme="blue">
          Continue
        </Button>
      </VStack>
    </form>
  );
};

export default AuthForm;
