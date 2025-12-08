// LoginPage.js
import React, { useState } from "react";
import AuthForm from "./AuthForm";
import EnterPassword from "./EnterPassword";
import EnterCode from "./EnterCode";

const LoginPage = () => {
    const [userEmail, setUserEmail] = useState("");
    const [showPasswordPage, setShowPasswordPage] = useState(false);
    const [isEnterCode, setIsEnterCode] = useState(false);
    const [success, setSuccess] = useState(false); // Optional

    return (
        <>
            {!showPasswordPage && !isEnterCode && (
                <AuthForm
                    setUserEmail={setUserEmail}
                    setShowPasswordPage={setShowPasswordPage}
                />
            )}

            {showPasswordPage && !isEnterCode && (
                <EnterPassword
                    userEmail={userEmail}
                    setIsEnterCode={setIsEnterCode}
                />
            )}

            {isEnterCode && (
                <EnterCode
                    userEmail={userEmail}
                    setSuccess={setSuccess} // You can use it to show success UI later
                    setIsEnterCode={setIsEnterCode}
                />
            )}
        </>
    );
};

export default LoginPage;
