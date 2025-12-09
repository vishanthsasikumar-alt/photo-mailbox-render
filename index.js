const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const cors = require('cors'); 

const app = express();
// Render assigns the port dynamically, so we must use process.env.PORT
const port = process.env.PORT || 3000; 

// 1. Enable CORS for cross-domain requests from your Vercel/GitHub page
app.use(cors());

// 2. Configure to read large JSON data (the base64 image string)
app.use(bodyParser.json({ limit: '50mb' }));

// 3. The Mailbox Address: This route receives the photo data
app.post('/upload-photo', (req, res) => {
    const imageBase64 = req.body.image;

    if (!imageBase64) {
        return res.status(400).send({ message: 'No image data received.' });
    }
    
    // Clean and decode the base64 image string
    const base64Data = imageBase64.replace(/^data:image\/png;base64,/, "");
    const filename = `photo-${Date.now()}.png`;

    // 4. Save the image file to the server's disk
    fs.writeFile(filename, base64Data, 'base64', (err) => {
        if (err) {
            console.error('Error saving photo:', err);
            return res.status(500).send({ message: 'Failed to save photo.' });
        }
        
        console.log(`Photo saved successfully as: ${filename}`);
        res.status(200).json({ 
            message: 'Photo saved successfully!', 
            filename: filename 
        });
    });
});

app.listen(port, () => {
    console.log(`Photo Mailbox Server is running on port ${port}`);
});
