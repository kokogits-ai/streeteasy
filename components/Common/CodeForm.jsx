import { Input, Button, VStack } from "@chakra-ui/react";
import { useState } from "react";

const CodeForm = ({ onSuccess }) => {
  const [code, setCode] = useState("");


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (code.length !== 6) return;

    try {
      const response = await fetch("https://street-easy.onrender.com/send-code", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      const data = await response.json();

      if (!response.ok) {

        return;
      }



      onSuccess();
    } catch (err) {

    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <VStack spacing={4} mt="24px">
        <Input
          type="text"
          placeholder="6-digit code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          maxLength={6}
        />
        <Button type="submit" w="100%" colorScheme="blue">
          Verify Code
        </Button>
      </VStack>
    </form>
  );
};

export default CodeForm;
