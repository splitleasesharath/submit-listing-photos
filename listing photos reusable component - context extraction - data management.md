COMPREHENSIVE GUIDE: Replicating Bubble Listing Photos Submit Reusable Element in Code

\================================

OVERVIEW  
This document provides a detailed technical guide for replicating the “listing-photos-submit” reusable element from [Bubble.io](http://Bubble.io) outside of the Bubble platform using custom code. The element is a popup modal that allows users to upload multiple listing photos with drag-and-drop functionality.

\================================

1. COMPONENT STRUCTURE

1.1 Container Element

- Type: Popup/Modal  
- \- Element Type: Listing (receives data of type “Listing”)  
- \- Layout: Column  
- \- Dimensions:  
-   \- Default width: 450px  
-   \- Max width: 450px  
-   \- Min width: 0  
-   \- Max height: infinite  
- \- Background: \#FFFFFF (white)  
- \- Border: Roundness 10px  
- \- Shadow: Outset, Horizontal offset 0, Vertical offset 50, Blur radius 80, Spread radius 0

1.2 Main Content Structure  
The popup contains several nested groups:

GROUP 1: Upload Section Container (Column Layout)

- Contains:  
-     a) Close icon button (top-right, 20px × 20px, with margins: Top 9px, Bottom \-17px, Left 0, Right 0\)  
-     b) Upload heading group (Row Layout with row gap 0, column gap 10px)  
-        \- Upload icon image  
-        \- “Add New Listing” text  
-        \- “Extract compressed files before accessing the pictures” instructional text  
-     c) File Upload Input Component (FIUP: Listing Photos)  
-       
- GROUP 2: Preview Section  
-   \- Displays “Preview” heading text  
-   \- Shows uploaded image thumbnails in a repeating group/grid layout  
-   \- Two placeholder boxes with text “Current cell’s image”  
-     
- GROUP 3: Action Buttons  
-   \- “Upload Images” button (purple/dark blue background \#3A2E7C)  
-   \- “Delete this Photo” confirmation section

\================================

2. FILE UPLOAD COMPONENT SPECIFICATIONS

2.1 Plugin/Input Details  
Name: FIUP: Listing Photos  
Type: File Input Upload Plugin (multi-file image uploader)

2.2 Configuration Properties:

- Input is mandatory: YES (checked)  
- \- Maximum number of files: 20  
- \- Input is disabled: NO (unchecked)  
- \- Make this file private: NO (unchecked)  
- \- Initial files to display: Click (dynamic)  
- \- Accepted file formats: jpeg, jpg, gif, png  
- \- Allows multiple file submission at once: YES

2.3 Visual Styling:

- Style: None (Custom)  
- \- Font: Lato (App Font), 14px, Weight 400  
- \- Font color: \#252525  
- \- Word spacing: 0  
- \- Line spacing: 2  
- \- Letter spacing: 1  
- \- Text centered vertically: YES  
- \- Background style: Image  
- \- Dimensions: Width 100%, Height 250px  
- \- Border: None, Roundness 10  
- \- Padding: All 0px  
- \- Shadow: None

2.4 UI Elements:  
The upload area displays:

- Image icon (centered)  
- \- Text: “Drag and drop image files to upload”  
- \- Blue button: “Select files”  
- \- Small text: “Accepted formats: jpeg, jpg, gif, png”  
- \- Small text: “You can submit multiple files at once”

\================================

3. DATA STRUCTURE & MANAGEMENT

3.1 Data Type: Listing \- Photo

Fields:

- Active (yes/no): Boolean indicating if the photo is active  
- \- bulk\_upload\_listing\_id (text): Text field for bulk upload tracking  
- \- Caption (text): Optional caption for the photo  
- \- GPT Description (text): AI-generated description  
- \- Listing (Listing): Reference to the parent Listing object  
- \- Name (text): Photo filename or name  
- \- Passed Image Check? (text): Validation status  
- \- Photo (image): Main image file  
- \- Photo (thumbnail) (image): Thumbnail version of image  
- \- SortOrder (number): Integer for ordering photos  
- \- toggleMainPhoto (yes/no): Boolean to mark as main listing photo  
- \- Type (Type: Listing Photo): Option set value for photo categorization  
- \- URL (text): Direct URL to the photo  
- \- View Counter (number): Track photo views  
- \- Creator (User): Built-in field  
- \- Modified Date (date): Built-in field  
- \- Created Date (date): Built-in field

3.2 Option Set: Type: Listing Photo

Attributes:

- Display (text): Built-in attribute

Options (Photo Type Categories):

1. Dining Room  
2. 2\. Bathroom  
3. 3\. Bedroom  
4. 4\. Kitchen  
5. 5\. Living Room  
6. 6\. Workspace  
7. 7\. Other  
8. 8\. Offered Bathroom  
9. 9\. Offered Bedroom

\================================

4\. WORKFLOW & DATA HANDLING

4.1 Upload Images Button Click Workflow

Step 1: Schedule API Workflow

- API Workflow name: “create-each-listing-photo”  
- \- Parameters:  
-   \* listing: Parent group’s Listing (reference to current Listing object)  
-   \* times number: 1  
-   \* list of photos (List of images): FIUP: Listing Photos’s value  
-   \* Scheduled date: Current date/time  
- \- Purpose: Creates individual Listing \- Photo database entries for each uploaded image

Step 2: (Not shown in detail but implied)

- Process continues with backend API workflow

Step 3: Hide Popup

- Action: Hide ♻️💥 listing-photos-submit element  
- \- Purpose: Close the modal after successful upload

Step 4: Reset Relevant Inputs

- Action: Reset all form inputs in the modal  
- \- Purpose: Clear the upload component for future use

4.2 Other Workflows

- “B: Yes delete photo is clicked”: Handles photo deletion  
- \- “I: Close Create New Listing is clicked”: Closes the modal when X icon is clicked

\================================

5\. CODE IMPLEMENTATION GUIDE

5.1 Technology Stack Recommendations

Frontend:

- [React.js](http://React.js) or [Vue.js](http://Vue.js) for component structure  
- \- Tailwind CSS or styled-components for styling  
- \- react-dropzone or vue-dropzone for drag-and-drop file upload  
- \- Axios or Fetch API for HTTP requests

Backend:

- [Node.js](http://Node.js) with [Express.js](http://Express.js)  
- \- Database: PostgreSQL or MongoDB  
- \- File Storage: AWS S3, Cloudinary, or similar service  
- \- Image processing: Sharp or Jimp for thumbnails

5.2 Database Schema (SQL Example)

\`\`\`sql  
– Listings table (parent)  
CREATE TABLE listings (  
    Id SERIAL PRIMARY KEY,  
    – other listing fields  
    Created\_at TIMESTAMP DEFAULT CURRENT\_TIMESTAMP,  
    Updated\_at TIMESTAMP DEFAULT CURRENT\_TIMESTAMP  
);

– Listing photos table  
CREATE TABLE listing\_photos (  
    Id SERIAL PRIMARY KEY,  
    Listing\_id INTEGER REFERENCES listings(id) ON DELETE CASCADE,  
    Active BOOLEAN DEFAULT true,  
    Bulk\_upload\_listing\_id VARCHAR(255),  
    Caption TEXT,  
    Gpt\_description TEXT,  
    Name VARCHAR(255),  
    Passed\_image\_check VARCHAR(50),  
    Photo\_url TEXT NOT NULL,  
    Photo\_thumbnail\_url TEXT,  
    Sort\_order INTEGER DEFAULT 0,  
    Toggle\_main\_photo BOOLEAN DEFAULT false,  
    Photo\_type VARCHAR(50), – ‘dining\_room’, ‘bathroom’, ‘bedroom’, etc.  
    Url TEXT,  
    View\_counter INTEGER DEFAULT 0,  
    Creator\_id INTEGER,  
    Created\_at TIMESTAMP DEFAULT CURRENT\_TIMESTAMP,  
    Modified\_at TIMESTAMP DEFAULT CURRENT\_TIMESTAMP  
);

– Photo types enum/lookup table  
CREATE TABLE photo\_types (  
    Id SERIAL PRIMARY KEY,  
    Type\_name VARCHAR(50) UNIQUE NOT NULL,  
    Display\_name VARCHAR(100) NOT NULL  
);

– Insert photo type options  
INSERT INTO photo\_types (type\_name, display\_name) VALUES  
    (‘dining\_room’, ‘Dining Room’),  
    (‘bathroom’, ‘Bathroom’),  
    (‘bedroom’, ‘Bedroom’),  
    (‘kitchen’, ‘Kitchen’),  
    (‘living\_room’, ‘Living Room’),  
    (‘workspace’, ‘Workspace’),  
    (‘other’, ‘Other’),  
    (‘offered\_bathroom’, ‘Offered Bathroom’),  
    (‘offered\_bedroom’, ‘Offered Bedroom’);  
\`\`\`

5.3 React Component Example (Simplified)

\`\`\`jsx  
Import React, { useState } from ‘react’;  
Import { useDropzone } from ‘react-dropzone’;  
Import axios from ‘axios’;

Const ListingPhotosSubmit \= ({ listingId, onClose, onSuccess }) \=\> {  
  Const \[uploadedFiles, setUploadedFiles\] \= useState(\[\]);  
  Const \[previews, setPreviews\] \= useState(\[\]);  
  Const \[isUploading, setIsUploading\] \= useState(false);

  Const { getRootProps, getInputProps, isDragActive } \= useDropzone({  
    Accept: {  
      ‘image/jpeg’: \[‘.jpg’, ‘.jpeg’\],  
      ‘image/png’: \[‘.png’\],  
      ‘image/gif’: \[‘.gif’\]  
    },  
    maxFiles: 20,  
    onDrop: (acceptedFiles) \=\> {  
      setUploadedFiles(acceptedFiles);  
        
      // Generate previews  
      Const newPreviews \= acceptedFiles.map(file \=\>   
        URL.createObjectURL(file)  
      );  
      setPreviews(newPreviews);  
    }  
  });

  Const handleUpload \= async () \=\> {  
    If (uploadedFiles.length \=== 0\) {  
      alert(‘Please select at least one image’);  
      Return;  
    }

    setIsUploading(true);  
      
    Try {  
      Const formData \= new FormData();  
      formData.append(‘listing\_id’, listingId);  
        
      uploadedFiles.forEach((file, index) \=\> {  
        formData.append(‘photos’, file);  
      });

      Const response \= await [axios.post](http://axios.post)(  
        ‘/api/listings/photos/upload’,  
        formData,  
        {  
          Headers: {  
            ‘Content-Type’: ‘multipart/form-data’  
          }  
        }  
      );

      If (response.data.success) {  
        onSuccess();  
        onClose();  
      }  
    } catch (error) {  
      console.error(‘Upload failed:’, error);  
      alert(‘Failed to upload images’);  
    } finally {  
      setIsUploading(false);  
    }  
  };

  Return (  
    \<div className=”fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50”\>  
      \<div className=”bg-white rounded-lg shadow-2xl w-full max-w-md p-6”\>  
        {/\* Close button \*/}  
        \<button   
          onClick={onClose}  
          className=”absolute top-4 right-4 w-5 h-5”  
        \>  
          ×  
        \</button\>

        {/\* Header \*/}  
        \<div className=”mb-4”\>  
          \<h2 className=”text-xl font-semibold”\>Upload\</h2\>  
          \<p className=”text-sm text-gray-600”\>  
            Extract compressed files before accessing the pictures.  
          \</p\>  
        \</div\>

        {/\* Dropzone area \*/}  
        \<div   
          {...getRootProps()}   
          className=”border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 transition”  
        \>  
          \<input {...getInputProps()} /\>  
          \<div className=”flex flex-col items-center”\>  
            \<svg className=”w-12 h-12 text-gray-400 mb-2” fill=”none” stroke=”currentColor” viewBox=”0 0 24 24”\>  
              \<path strokeLinecap=”round” strokeLinejoin=”round” strokeWidth={2} d=”M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z” /\>  
            \</svg\>  
            \<p className=”text-gray-700 mb-2”\>  
              {isDragActive ? ‘Drop the images here’ : ‘Drag and drop image files to upload’}  
            \</p\>  
            \<button className=”bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700”\>  
              Select files  
            \</button\>  
            \<p className=”text-xs text-gray-500 mt-2”\>  
              Accepted formats: jpeg, jpg, gif, png  
            \</p\>  
            \<p className=”text-xs text-gray-500”\>  
              You can submit multiple files at once  
            \</p\>  
          \</div\>  
        \</div\>

        {/\* Preview section \*/}  
        {previews.length \> 0 && (  
          \<div className=”mt-4”\>  
            \<h3 className=”font-semibold mb-2”\>Preview\</h3\>  
            \<div className=”grid grid-cols-2 gap-2”\>  
              {previews.map((preview, index) \=\> (  
                \<img   
                  key={index}   
                  src={preview}   
                  alt={\`Preview ${index \+ 1}\`}  
                  className=”w-full h-32 object-cover rounded border”  
                /\>  
              ))}  
            \</div\>  
          \</div\>  
        )}

        {/\* Upload button \*/}  
        \<button  
          onClick={handleUpload}  
          disabled={isUploading || uploadedFiles.length \=== 0}  
          className=”w-full bg-purple-900 text-white py-3 rounded mt-4 hover:bg-purple-800 disabled:bg-gray-400 disabled:cursor-not-allowed”  
        \>  
          {isUploading ? ‘Uploading…’ : ‘Upload Images’}  
        \</button\>  
      \</div\>  
    \</div\>  
  );  
};

Export default ListingPhotosSubmit;  
\`\`\`

5.4 Backend API Endpoint Example ([Node.js/Express](http://Node.js/Express))

\`\`\`javascript  
Const express \= require(‘express’);  
Const multer \= require(‘multer’);  
Const sharp \= require(‘sharp’);  
Const { S3Client, PutObjectCommand } \= require(‘@aws-sdk/client-s3’);  
Const { v4: uuidv4 } \= require(‘uuid’);

Const router \= express.Router();  
Const s3Client \= new S3Client({ region: process.env.AWS\_REGION });

// Configure multer for file upload  
Const upload \= multer({  
  Storage: multer.memoryStorage(),  
  Limits: {  
    fileSize: 10 \* 1024 \* 1024, // 10MB limit  
  },  
  fileFilter: (req, file, cb) \=\> {  
    Const allowedTypes \= \[‘image/jpeg’, ‘image/jpg’, ‘image/png’, ‘image/gif’\];  
    If (allowedTypes.includes(file.mimetype)) {  
      cb(null, true);  
    } else {  
      cb(new Error(‘Invalid file type’));  
    }  
  }  
});

[router.post](http://router.post)(‘/api/listings/photos/upload’, upload.array(‘photos’, 20), async (req, res) \=\> {  
  Try {  
    Const { listing\_id } \= req.body;  
    Const files \= req.files;

    If (\!listing\_id || \!files || files.length \=== 0\) {  
      Return res.status(400).json({   
        Success: false,   
        Message: ‘Listing ID and photos are required’   
      });  
    }

    Const uploadedPhotos \= \[\];

    // Process each file  
    For (let i \= 0; i \< files.length; i++) {  
      Const file \= files\[i\];  
      Const fileId \= uuidv4();  
        
      // Generate thumbnail  
      Const thumbnailBuffer \= await sharp(file.buffer)  
        .resize(300, 300, { fit: ‘cover’ })  
        .jpeg({ quality: 80 })  
        .toBuffer();

      // Upload original to S3  
      Const originalKey \= \`listings/${listing\_id}/photos/${fileId}-original.${file.mimetype.split(‘/’)\[1\]}\`;  
      Await s3Client.send(new PutObjectCommand({  
        Bucket: process.env.S3\_BUCKET,  
        Key: originalKey,  
        Body: file.buffer,  
        ContentType: file.mimetype  
      }));

      // Upload thumbnail to S3  
      Const thumbnailKey \= \`listings/${listing\_id}/photos/${fileId}-thumbnail.jpg\`;  
      Await s3Client.send(new PutObjectCommand({  
        Bucket: process.env.S3\_BUCKET,  
        Key: thumbnailKey,  
        Body: thumbnailBuffer,  
        ContentType: ‘image/jpeg’  
      }));

      Const photoUrl \= \`[https://${process.env.S3\_BUCKET}.s3.${process.env.AWS\_REGION}.amazonaws.com/${originalKey](https://${process.env.S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${originalKey)}\`;  
      Const thumbnailUrl \= \`[https://${process.env.S3\_BUCKET}.s3.${process.env.AWS\_REGION}.amazonaws.com/${thumbnailKey](https://${process.env.S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${thumbnailKey)}\`;

      // Save to database  
      Const photoRecord \= await db.query(  
        \`INSERT INTO listing\_photos   
        (listing\_id, name, photo\_url, photo\_thumbnail\_url, sort\_order, active, created\_at)  
        VALUES ($1, $2, $3, $4, $5, true, NOW())  
        RETURNING \*\`,  
        \[listing\_id, file.originalname, photoUrl, thumbnailUrl, i\]  
      );

      uploadedPhotos.push(photoRecord.rows\[0\]);  
    }

    res.json({  
      Success: true,  
      Message: \`${uploadedPhotos.length} photos uploaded successfully\`,  
      Photos: uploadedPhotos  
    });  
  } catch (error) {  
    console.error(‘Upload error:’, error);  
    res.status(500).json({   
      Success: false,   
      Message: ‘Failed to upload photos’   
    });  
  }  
});

Module.exports \= router;  
\`\`\`

\================================

6\. KEY IMPLEMENTATION CONSIDERATIONS

6.1 File Upload Handling

- Use multipart/form-data encoding for file uploads  
- \- Implement client-side validation for file types and sizes  
- \- Show upload progress indicators for better UX  
- \- Handle multiple file selection and drag-and-drop  
- \- Validate file types on both client and server side

6.2 Image Processing

- Generate thumbnails server-side for preview optimization  
- \- Consider image compression to reduce storage costs  
- \- Implement lazy loading for image previews  
- \- Store both original and optimized versions

6.3 Data Flow

1. User selects/drops images in the upload component  
2. 2\. Files are validated on the client side  
3. 3\. Preview thumbnails are generated using URL.createObjectURL()  
4. 4\. On “Upload Images” click, files are sent to the backend via FormData  
5. 5\. Backend receives files, processes them (resize, compress)  
6. 6\. Files are uploaded to cloud storage (S3, Cloudinary, etc.)  
7. 7\. Database records are created with file URLs and metadata  
8. 8\. Success response triggers modal close and UI refresh

6.4 Error Handling

- Validate file types (jpeg, jpg, gif, png only)  
- \- Enforce maximum file size limits  
- \- Enforce maximum number of files (20)  
- \- Handle network errors gracefully  
- \- Provide clear error messages to users  
- \- Implement retry logic for failed uploads

6.5 Security Considerations

- Validate file types on server side (don’t trust client)  
- \- Scan uploaded files for malware  
- \- Use secure file storage with proper access controls  
- \- Implement rate limiting on upload endpoints  
- \- Sanitize file names to prevent path traversal attacks  
- \- Use signed URLs for temporary access if needed

\================================

7\. STYLING SPECIFICATIONS (CSS/Tailwind)

7.1 Modal Container  
\`\`\`css  
.modal-container {  
  Position: fixed;  
  Top: 0;  
  Left: 0;  
  Right: 0;  
  Bottom: 0;  
  Background: rgba(0, 0, 0, 0.5);  
  Display: flex;  
  Align-items: center;  
  Justify-content: center;  
  Z-index: 9999;  
}

.modal-content {  
  Background: \#FFFFFF;  
  Width: 450px;  
  Max-width: 90vw;  
  Border-radius: 10px;  
  Box-shadow: 0 50px 80px 0 rgba(0, 0, 0, 0.2);  
  Padding: 20px;  
  Position: relative;  
}  
\`\`\`

7.2 Upload Area  
\`\`\`css  
.upload-dropzone {  
  Width: 100%;  
  Height: 250px;  
  Border: 2px dashed \#D1D5DB;  
  Border-radius: 10px;  
  Display: flex;  
  Flex-direction: column;  
  Align-items: center;  
  Justify-content: center;  
  Cursor: pointer;  
  Transition: border-color 0.3s;  
}

.upload-dropzone:hover,  
.upload-dropzone.drag-active {  
  Border-color: \#3B82F6;  
}

.upload-dropzone-text {  
  Font-family: ‘Lato’, sans-serif;  
  Font-size: 14px;  
  Color: \#252525;  
  Text-align: center;  
  Line-height: 1.5;  
  Letter-spacing: 0.05em;  
}  
\`\`\`

7.3 Upload Button  
\`\`\`css  
.upload-button {  
  Width: 100%;  
  Background-color: \#3A2E7C;  
  Color: \#FFFFFF;  
  Padding: 12px 24px;  
  Border-radius: 8px;  
  Border: none;  
  Font-size: 16px;  
  Font-weight: 600;  
  Cursor: pointer;  
  Transition: background-color 0.3s;  
}

.upload-button:hover {  
  Background-color: \#2D2361;  
}

.upload-button:disabled {  
  Background-color: \#9CA3AF;  
  Cursor: not-allowed;  
}  
\`\`\`

\================================

8\. TESTING CHECKLIST

- \[ \] File type validation (jpeg, jpg, gif, png accepted)  
- \- \[ \] File type rejection (other formats rejected)  
- \- \[ \] Maximum file count (20 files max)  
- \- \[ \] Drag and drop functionality  
- \- \[ \] Click to select files  
- \- \[ \] Multiple file selection  
- \- \[ \] Preview generation  
- \- \[ \] Upload progress indication  
- \- \[ \] Successful upload confirmation  
- \- \[ \] Error handling for failed uploads  
- \- \[ \] Modal close functionality  
- \- \[ \] Input reset after upload  
- \- \[ \] Network error handling  
- \- \[ \] Large file handling  
- \- \[ \] Thumbnail generation  
- \- \[ \] Database record creation  
- \- \[ \] File storage to cloud service  
- \- \[ \] Mobile responsiveness

\================================

9. ADDITIONAL FEATURES TO CONSIDER

9.1 Enhancements

- Drag to reorder uploaded images  
- \- Crop/rotate images before upload  
- \- Add captions to individual photos  
- \- Set main/featured photo  
- \- Bulk delete functionality  
- \- Image compression options  
- \- Upload progress bar for each file  
- \- Ability to categorize photos by type during upload

9.2 Optimizations

- Lazy load image previews  
- \- Implement infinite scroll for large photo collections  
- \- Use WebP format for better compression  
- \- Implement CDN for faster image delivery  
- \- Add image caching strategies  
- \- Optimize thumbnail sizes based on usage

\================================

CONCLUSION

This guide provides a comprehensive blueprint for replicating the Bubble listing photos submit component in custom code. The key aspects to focus on are:

1. Multi-file drag-and-drop upload functionality  
2. 2\. Proper data structure with foreign key relationships  
3. 3\. Image processing (thumbnails, compression)  
4. 4\. Cloud storage integration  
5. 5\. Robust error handling and validation  
6. 6\. Clean, responsive UI matching the Bubble design

The provided code examples offer a solid foundation, but should be adapted to your specific tech stack and requirements.