import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailData from "../json/emailData";

const AutoEmail = () => {

    const [isSending, setIsSending] = useState(false);

    const sendEmails = async () => {
        setIsSending(true);
        let count = 0;

        try {
            // Send POST requests for each object in the JSON array
            for (const hr of emailData) {
                const data = new FormData();
                data.append("name", hr.name);
                data.append("gmail", hr.email);
                data.append("subject", hr.subject);
                data.append("role", hr.role);
                data.append("company", hr.company);

                // Send the POST request
                await axios.post("http://localhost:5000/send-mail", data);

                count++;

                console.log(`Emails sent: ${count} to ${hr.email}`);

                toast.success("Email Sent Successfully");
            }

        } catch (error) {
            toast.error("Error sending email");
        } finally {
            setIsSending(false);
        }
    };

    return (
        <>
            <div className="container">
                <h2 className="text-center">Send Emails</h2>
                <p className="text-center">Click the button below to start sending emails.</p>
                <div className="d-flex justify-content-center">
                    <button
                        className="btn btn-primary"
                        onClick={sendEmails}
                        disabled={isSending}
                    >
                        {isSending ? "Sending..." : "Start"}
                    </button>
                </div>
            </div>

        </>
    );
};

export default AutoEmail;
