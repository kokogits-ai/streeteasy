/* eslint-disable react/no-unescaped-entities */

import {
  Box,
  Modal,
  ModalContent,
  ModalOverlay,
  ModalBody,
  Button,
  useDisclosure,
  Flex,
  Icon,
  Text,
  Link,
} from "@chakra-ui/react";
import React, { useState } from "react";
import { AppleBtn, GoogleBtn } from "./AppleBtn";
import { LiaTimesSolid } from "react-icons/lia";
import { BsChevronLeft } from "react-icons/bs";
import EnterCode from "./EnterCode";
import SuccessContent from "./SuccessContent";
import AuthForm from "./AuthForm";
import PasswordForm from "./PasswordForm";

const AuthModal = ({ children, statuses = "" }) => {
  const [status, setStatus] = useState(statuses);
  const [step, setStep] = useState("email");
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [userEmail, setUserEmail] = useState("");

  const goBack = () => {
    if (step === "password") setStep("email");
    else if (step === "code") setStep("password");
  };

  return (
    <>
      <Box onClick={onOpen} cursor="pointer" display="inline">
        {children}
      </Box>

      <Modal isOpen={isOpen} onClose={onClose} isCentered blockScrollOnMount>
        <ModalOverlay />
        <ModalContent
          rounded="0px"
          maxH={["100vh", "95vh"]}
          overflowY={"auto"}
          maxW={["360px", "448px"]}
          w="100%"
          color="rgb(26, 31, 44)"
          p={["48px 0px", "48px 0px"]}
          pos="relative"
        >
          <ModalBody pb="8px">
            <Flex align="center" justify={"space-between"}>
              {step !== "email" && (
                <Icon
                  pos="absolute"
                  left="24px"
                  top="24px"
                  boxSize={"24px"}
                  as={BsChevronLeft}
                  onClick={goBack}
                  cursor="pointer"
                />
              )}
              <Icon
                pos="absolute"
                right="24px"
                top="24px"
                boxSize={"24px"}
                as={LiaTimesSolid}
                onClick={() => {
                  setStep("email");
                  onClose();
                }}
                cursor="pointer"
              />
            </Flex>

            {step === "success" ? (
              <Box minH="70vh" mt="-20px">
                <SuccessContent onClose={() => {
                  setStep("email");
                  onClose();
                }} />
              </Box>
            ) : (
              <Box>
                <Box
                  px={["16px", "32px"]}
                  borderBottom={"1px solid rgb(230, 230, 230)"}
                >
                  <Text
                    fontSize={["28px", "32px"]}
                    fontWeight={300}
                    pt="2px"
                    textAlign="center"
                  >
                    {step === "email"
                      ? status === "signup"
                        ? "Sign up to StreetEasy"
                        : "Sign in to StreetEasy"
                      : step === "password"
                        ? "Enter your password"
                        : "Verify it’s you"}
                  </Text>

                  <Text color="rgb(98, 100, 106)" mt="8px" textAlign="center">
                    {step === "email"
                      ? "Enter your email to get a verification code."
                      : step === "password"
                        ? `Welcome back, ${userEmail}`
                        : `Enter the 6-digit code sent to ${userEmail}`}
                  </Text>

                  {step === "email" && (
                    <AuthForm
                      setUserEmail={setUserEmail}
                      setStep={setStep}
                      status={status}
                    />
                  )}

                  {step === "password" && (
                    <PasswordForm
                      userEmail={userEmail}
                      setStep={setStep}
                    />
                  )}

                  {step === "code" && (
                    <EnterCode
                      userEmail={userEmail}
                      setStep={setStep}
                    />
                  )}

                  {step === "email" && (
                    <>
                      <Box mt="20px" textAlign="center">
                        <div className="styled__SplitDivider-sc-lbnclp-0 kksSrT">
                          <p className="Typography__Body-sc-100sue7-0 styled__SplitText-sc-lbnclp-1 bifKRW fAQRSC">
                            or
                          </p>
                        </div>
                      </Box>

                      <Box mt="8px">
                        <AppleBtn status={status} />
                        <GoogleBtn status={status} />
                      </Box>
                    </>
                  )}
                </Box>

                {step === "email" && (
                  <Box mt="8px" px={["16px", "32px"]}>
                    <Text fontSize={"18px"} textAlign="center" fontWeight={300}>
                      {status === "signup"
                        ? "Already have an account?"
                        : "Don't have an account?"}
                    </Text>

                    <Box my="16px">
                      <Button
                        border="1px solid rgb(148, 148, 148)"
                        bgColor="white"
                        w="100%"
                        rounded="0px"
                        h="46px"
                        color="rgb(24, 118, 219)"
                        fontSize={"12px"}
                        onClick={() => {
                          setStatus(status === "signup" ? "" : "signup");
                        }}
                      >
                        {status === "signup" ? "SIGN IN" : "SIGN UP"}
                      </Button>
                    </Box>

                    <Box textAlign="center" color="rgb(98, 100, 106)">
                      By signing up or signing in, you agree to StreetEasy's{" "}
                      <Link
                        href="#"
                        color="rgb(24, 118, 219)"
                        textDecor="underline"
                      >
                        Terms of Use
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="#"
                        color="rgb(24, 118, 219)"
                        textDecor="underline"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </Box>
                  </Box>
                )}
              </Box>
            )}
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};

export default AuthModal;
