import React, { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ManualEmail = () => {
    const [hrData, setHrData] = useState({
        name: "",
        gmail: "",
        subject: "Applying for Software Developer",
        resume: null,
        role: "Software Developer",
        company: ""
    });

    const handleChange = (e) => {
        setHrData({ ...hrData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setHrData({ ...hrData, resume: e.target.files[0] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Trim the form data values
        const trimmedFormData = {
            name: hrData.name.trim(),
            gmail: hrData.gmail.trim(),
            subject: hrData.subject.trim(),
            role: hrData.role.trim(),
            company: hrData.company.trim(),
            resume: hrData.resume,
        };

        const data = new FormData();
        data.append("name", trimmedFormData.name);
        data.append("gmail", trimmedFormData.gmail);
        data.append("subject", trimmedFormData.subject);
        data.append("role", trimmedFormData.role);
        data.append("resume", trimmedFormData.resume);
        data.append("company", trimmedFormData.company);

        try {
            await axios.post("http://localhost:5000/send-mail", data);

            toast.success("Email Sent Successfully");

            setHrData({
                name: "",
                gmail: "",
                subject: "Applying for Software Developer",
                resume: null,
                role: "Software Developer",
                company: "",
            });

        } catch (error) {
            toast.error("Error sending email");
        }
    };

    return (

        <>
            <div className="container-fluid bg-dark">
                <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-5">
                        <div className="card shadow-lg p-4">
                            <h2 className="text-center">Submit Hr Details</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-control"
                                        placeholder="Enter Hr name"
                                        onChange={handleChange}
                                        value={hrData.name}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        name="gmail"
                                        className="form-control"
                                        placeholder="Enter Hr email"
                                        onChange={handleChange}
                                        value={hrData.gmail}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Subject</label>
                                    <input
                                        type="text"
                                        name="subject"
                                        className="form-control"
                                        placeholder="Enter subject"
                                        onChange={handleChange}
                                        value={hrData.subject}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Role</label>
                                    <input
                                        type="text"
                                        name="role"
                                        className="form-control"
                                        placeholder="Enter role"
                                        onChange={handleChange}
                                        value={hrData.role}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Company</label>
                                    <input
                                        type="text"
                                        name="company"
                                        className="form-control"
                                        placeholder="Enter company name"
                                        onChange={handleChange}
                                        value={hrData.company}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Upload Resume</label>
                                    <input
                                        type="file"
                                        name="resume"
                                        className="form-control"
                                        onChange={handleFileChange}
                                    />
                                </div>

                                <button type="submit" className="btn btn-primary w-100">Submit</button>
                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </>

    );
};

// Wrap the component in ToastContainer to show the toasts
export default ManualEmail


