const express = require('express');
const multer = require('multer');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const nodemailer = require('nodemailer');
const cors = require('cors');
const dotenv = require('dotenv');
const { htmlToText } = require('html-to-text');
const puppeteer = require('puppeteer');

dotenv.config();
const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

const upload = multer({ dest: 'uploads/' });

app.post('/send-mail', upload.single('resume'), async (req, res) => {
    const { name, gmail, subject, role, company } = req.body;
    // const resumePath = req.file.path;
    const resumePath = `assets/Sadhik_resume.pdf`

    // Generate PDF
    const pdfPath = `uploads/sadhik_cover_letter.pdf`;
    const coverLetter = fs.readFileSync('./coverLetter.html', 'utf-8');
    const generatePdfFromHtml = async () => {
        const browser = await puppeteer.launch();
        const page = await browser.newPage();

        const updatedCoverLetter = coverLetter
            .replace(/{name}/g, name)       
            .replace(/{role}/g, role)       
            .replace(/{company}/g, company) 
            .replace(/{date}/g, new Date().toLocaleDateString()); 


        await page.setContent(updatedCoverLetter);
        await page.pdf({ path: 'uploads/sadhik_cover_letter.pdf' });

        await browser.close();
    };

    generatePdfFromHtml();

    // Send Email
    let transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: { user: process.env.EMAIL, pass: process.env.EMAIL_PASSWORD }
    });

    const emailBody = fs.readFileSync('./emailBody.html', 'utf-8')
        .replace('{name}', name)
        .replace('{role}', role)
        .replace('{company}', company);

    let mailOptions = {
        from: process.env.EMAIL,
        to: gmail,
        subject: subject,
        html: emailBody,
        attachments: [
            { filename: 'Sadhik_Cover_Letter.pdf', path: pdfPath },
            // { filename: req.file.originalname, path: resumePath }
            { filename: 'Sadhik_Resume.pdf', path: resumePath }

        ]
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) return res.status(500).send(error.toString());
        res.status(200).send('Email Sent Successfully');
    });
});

app.listen(port, () => console.log(`Server running on port ${port}`));
