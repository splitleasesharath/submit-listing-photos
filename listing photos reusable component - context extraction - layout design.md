LISTING PHOTOS SUBMIT REUSABLE ELEMENT \- COMPREHENSIVE REPLICATION GUIDE

OVERVIEW  
This document provides a complete guide to replicate the “listing-photos-submit” reusable element from Bubble in pure HTML, CSS, and JavaScript. The element is a sophisticated image upload interface with drag-and-drop functionality, preview capabilities, and confirmation dialogs.

COMPONENT STRUCTURE HIERARCHY

Main Container: G: listing-photos-submit  
├── Group Listing (Upload Section)  
│   ├── Icon: Close/Cancel  
│   ├── Group Listing (Inner Container)  
│   │   └── Text: “Extract compressed files…”  
│   └── FLUP: Listing Photos (File Upload)  
├── Group Listing Preview of images  
│   └── Repeating Group (Image Previews)  
├── Group: upload images button  
│   └── B: Upload Images (Button)  
└── Popup: Delete this Photo  
    ├── Text: “Delete this Photo”  
    ├── Text: “This action cannot be undone”  
    ├── Text: Dynamic listing reference  
    ├── Button: “No”  
    └── Button: “Delete Photo”

DETAILED DESIGN SPECIFICATIONS

1. MAIN CONTAINER (G: listing-photos-submit)  
2. Layout Properties:  
3. \- Width: 100%  
4. \- Height: 0px \- inf (fits to content)  
5. \- Parent container type: Column (edit)  
6. \- Fixed width: enabled  
7. \- Fit height to content: enabled  
8. \- Horizontal alignment: centered  
9. \- Margins: 0px all sides  
10. \- Padding: 0px all sides

Appearance:

- Background color: \#FFFFFF (white)  
- \- Border: Dotted, 1px width  
- \- Border color: \#6B6B6B (gray)  
- \- Border roundness: 10px  
- \- Shadow: None  
- \- Opacity: 100%

Conditionals:

1. When “This Group is visible”  
2.    \- Border style (all borders): None

2\. When “listing-photos-submit’s section is delete”

- This element is visible

2\. UPLOAD SECTION (Group Listing \- First)  
Layout Properties:

- Width: 100%  
- \- Height: 0px \- inf  
- \- Border: Solid bottom, 1px  
- \- Border color: \#000000 Heading Color

Appearance:

- Background: None  
- \- Opacity: 100%  
- \- No shadow

The upload section contains:

1) HEADER TEXT  
2) \- Text: “Upload”  
3) \- Font: DM Sans, 500 weight, 14px  
4) \- Color: Primary contrast (\#FFFFFF)  
5) \- Word spacing: 0, Line spacing: 1, Letter spacing: 0

b) INSTRUCTIONAL TEXT

- Text: “Extract compressed files before accessing the pictures.”  
- \- Font: DM Sans, 500 weight  
- \- Color: Standard text color  
- \- Positioned below header

3\. FILE UPLOAD AREA (FLUP: Listing Photos)  
Dimensions:

- Width: 100%  
- \- Height: 250px  
- \- Padding: V: 0, H: 0

Background Style: Image

- Static Image: Upload icon (image placeholder)  
- \- Dynamic image URL provided  
- \- Center the image: enabled  
- \- Make image as wide as parent: enabled  
- \- Background color if empty: \#FFFFFF

Border:

- Style: None (all borders)  
- \- Roundness: 10px

Appearance Elements:

1. Upload Icon (centered)  
2.    \- Icon representing image/photo  
3.    \- Navy blue color (\#2B3674 or similar)  
4.    \- Size: \~40-50px

2\. Main Text

- Text: “Drag and drop image files to upload”  
-    \- Font: DM Sans, regular weight  
-    \- Color: Dark gray/black  
-    \- Position: Center, below icon

3\. Button: “Select files”

- Background: \#2B5CE6 (blue)  
-    \- Text color: White  
-    \- Font: DM Sans, 500 weight, 14px  
-    \- Border radius: 8px  
-    \- Padding: 10px 24px  
-    \- Position: Center, below text

4\. Accepted Formats Text

- Text: “Accepted formats: jpeg, jpg, gif, png”  
-    \- Font: DM Sans, 11-12px  
-    \- Color: \#A0AEC0 (light gray)  
-    \- Position: Below button  
5. Multiple Files Text  
6.    \- Text: “You can submit multiple files at once”  
7.    \- Font: DM Sans, 11-12px  
8.    \- Color: \#A0AEC0 (light gray)  
9.    \- Position: Bottom of upload area

4\. PREVIEW SECTION (Group Listing Preview of images)  
Layout:

- Width: 100%  
- \- Height: 0px \- inf (fits content)  
- \- Background: None  
- \- Border: None (all sides)

Contains: Repeating Group

- Type of content: Listing  
- \- Data source: Parent group’s Listing  
- \- Layout: Grid/Row layout  
- \- Columns: 2  
- \- Cell spacing: \~10px

Each Preview Cell:

- Width: \~48% (to fit 2 columns with gap)  
- \- Height: Auto (maintains aspect ratio)  
- \- Border: 2px solid  
- \- Border color: \#6B8BF4 (light blue/purple)  
- \- Border radius: 10px  
- \- Background: White  
- \- Placeholder text: “Current cell’s image”  
- \- Font: Light gray  
- \- Padding: 20px

5\. UPLOAD BUTTON (B: Upload Images)  
Dimensions:

- Width: 128px  
- \- Height: 32px

Typography:

- Label: “Upload Images”  
- \- Font: DM Sans, 500 weight, 14px  
- \- Color: Primary contrast (\#FFFFFF)  
- \- Word spacing: 0, Line spacing: 1, Letter spacing: 0

Appearance:

- Style: None (Custom)  
- \- Background style: Flat color  
- \- Background color: Success (\#31135D) \- deep purple  
- \- Border: None (all borders)  
- \- Border roundness: 20px  
- \- Opacity: 100%  
- \- Shadow: None

Interaction:

- Box-shadow transition: Duration 200ms, Ease  
- \- This element isn’t clickable: unchecked

Conditionals (3):

- Visibility and state changes based on data

6\. DELETE CONFIRMATION POPUP  
Container Properties:

- Background: White  
- \- Border radius: 12px  
- \- Shadow: Medium drop shadow  
- \- Padding: 24px  
- \- Max-width: 400px  
- \- Centered on screen

Header Section:

- Icon: Delete/Trash icon (red)  
- \- Size: 24px  
- \- Color: \#E53E3E (red)

Title:

- Text: “Delete this Photo”  
- \- Font: DM Sans, 600 weight, 18px  
- \- Color: Dark (\#1A202C)  
- \- Margin bottom: 8px

Description:

- Text: “This action cannot be undone”  
- \- Font: DM Sans, 400 weight, 14px  
- \- Color: Gray (\#718096)  
- \- Margin bottom: 16px

Dynamic Reference:

- Text showing which photo will be deleted  
- \- Font: DM Sans, 400 weight, 12px  
- \- Color: Gray  
- \- Icon: Reusable element reference icon

Action Buttons Container:

- Display: Flex  
- \- Justify content: Space between  
- \- Gap: 12px  
- \- Margin top: 24px

“No” Button:

- Background: White  
- \- Border: 1px solid \#E2E8F0 (light gray)  
- \- Border radius: 8px  
- \- Color: \#2D3748 (dark gray)  
- \- Padding: 10px 24px  
- \- Font: DM Sans, 500 weight, 14px  
- \- Hover: Background \#F7FAFC

“Delete Photo” Button:

- Background: \#E53E3E (red)  
- \- Border: None  
- \- Border radius: 8px  
- \- Color: White  
- \- Padding: 10px 24px  
- \- Font: DM Sans, 500 weight, 14px  
- \- Hover: Background darken

COLOR PALETTE

Primary Colors:

- Primary Blue: \#2B5CE6  
- \- Success/Primary Dark: \#31135D (deep purple)  
- \- Heading Color: \#000000  
- \- Primary Contrast: \#FFFFFF

Secondary Colors:

- Border Gray: \#6B6B6B  
- \- Light Gray: \#A0AEC0  
- \- Preview Border: \#6B8BF4 (light blue)  
- \- Error Red: \#E53E3E

Text Colors:

- Primary Text: \#1A202C (very dark gray)  
- \- Secondary Text: \#718096 (medium gray)  
- \- Placeholder Text: \#CBD5E0 (light gray)

COMPLETE HTML STRUCTURE

\<\!DOCTYPE html\>  
\<html lang=”en”\>  
\<head\>  
    \<meta charset=”UTF-8”\>  
    \<meta name=”viewport” content=”width=device-width, initial-scale=1.0”\>  
    \<title\>Listing Photos Submit Component\</title\>  
    \<link href=”[https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700\&display=swap](https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap)” rel=”stylesheet”\>  
\</head\>  
\<body\>  
    \<\!-- Main Container →  
    \<div class=”listing-photos-submit”\>  
        \<\!-- Upload Section →  
        \<div class=”upload-section”\>  
            \<div class=”upload-header”\>  
                \<div class=”upload-icon-header”\>📤\</div\>  
                \<h3 class=”upload-title”\>Upload\</h3\>  
            \</div\>  
            \<p class=”upload-instruction”\>Extract compressed files before accessing the pictures.\</p\>  
              
            \<\!-- File Upload Area →  
            \<div class=”file-upload-area” id=”fileUploadArea”\>  
                \<div class=”upload-content”\>  
                    \<div class=”upload-icon”\>  
                        \<svg width=”50” height=”50” viewBox=”0 0 50 50” fill=”none”\>  
                            \<rect x=”8” y=”12” width=”34” height=”26” rx=”2” stroke=”\#2B3674” stroke-width=”2”/\>  
                            \<circle cx=”18” cy=”22” r=”3” fill=”\#2B3674”/\>  
                            \<path d=”M8 32 L18 24 L26 30 L34 22 L42 28 L42 38 L8 38 Z” fill=”\#2B3674” opacity=”0.3”/\>  
                        \</svg\>  
                    \</div\>  
                    \<p class=”upload-main-text”\>Drag and drop image files to upload\</p\>  
                    \<button class=”select-files-btn” id=”selectFilesBtn”\>Select files\</button\>  
                    \<input type=”file” id=”fileInput” multiple accept=”.jpeg,.jpg,.gif,.png” style=”display: none;”\>  
                    \<p class=”upload-formats”\>Accepted formats: jpeg, jpg, gif, png\</p\>  
                    \<p class=”upload-multiple”\>You can submit multiple files at once\</p\>  
                \</div\>  
            \</div\>  
        \</div\>  
          
        \<\!-- Preview Section →  
        \<div class=”preview-section” id=”previewSection”\>  
            \<h4 class=”preview-title”\>Preview\</h4\>  
            \<div class=”preview-grid” id=”previewGrid”\>  
                \<\!-- Preview items will be dynamically inserted here →  
            \</div\>  
        \</div\>  
          
        \<\!-- Upload Button →  
        \<div class=”upload-button-container”\>  
            \<button class=”upload-images-btn” id=”uploadImagesBtn”\>Upload Images\</button\>  
        \</div\>  
    \</div\>  
      
    \<\!-- Delete Confirmation Modal →  
    \<div class=”modal-overlay” id=”deleteModal”\>  
        \<div class=”modal-content”\>  
            \<button class=”modal-close” id=”modalClose”\>\&times;\</button\>  
            \<div class=”modal-icon”\>  
                \<svg width=”24” height=”24” viewBox=”0 0 24 24” fill=”\#E53E3E”\>  
                    \<path d=”M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z”/\>  
                \</svg\>  
            \</div\>  
            \<h3 class=”modal-title”\>Delete this Photo\</h3\>  
            \<p class=”modal-description”\>This action cannot be undone\</p\>  
            \<p class=”modal-reference” id=”modalReference”\>listing-photos-submit’s Listing photo to delete’s Photo\</p\>  
            \<div class=”modal-actions”\>  
                \<button class=”modal-btn modal-btn-cancel” id=”modalCancel”\>No\</button\>  
                \<button class=”modal-btn modal-btn-delete” id=”modalDelete”\>Delete Photo\</button\>  
            \</div\>  
        \</div\>  
    \</div\>  
\</body\>  
\</html\>

COMPLETE CSS STYLES

\<style\>  
/\* Reset and Base Styles \*/

* {  
*     Margin: 0;  
*     Padding: 0;  
*     Box-sizing: border-box;  
* }

Body {  
    Font-family: ‘DM Sans’, sans-serif;  
    Background-color: \#F7FAFC;  
    Padding: 40px 20px;  
}

/\* Main Container \*/  
.listing-photos-submit {  
    Max-width: 700px;  
    Margin: 0 auto;  
    Background-color: \#FFFFFF;  
    Border: 1px dotted \#6B6B6B;  
    Border-radius: 10px;  
    Overflow: hidden;  
}

.listing-photos-submit.active {  
    Border: none;  
}

/\* Upload Section \*/  
.upload-section {  
    Padding: 20px;  
    Border-bottom: 1px solid \#000000;  
}

.upload-header {  
    Display: flex;  
    Align-items: center;  
    Gap: 8px;  
    Margin-bottom: 12px;  
}

.upload-icon-header {  
    Font-size: 20px;  
}

.upload-title {  
    Font-size: 14px;  
    Font-weight: 500;  
    Color: \#1A202C;  
    Margin: 0;  
}

.upload-instruction {  
    Font-size: 13px;  
    Font-weight: 400;  
    Color: \#718096;  
    Margin-bottom: 20px;  
}

/\* File Upload Area \*/  
.file-upload-area {  
    Width: 100%;  
    Height: 250px;  
    Background-color: \#FFFFFF;  
    Border: 2px dashed \#CBD5E0;  
    Border-radius: 10px;  
    Display: flex;  
    Align-items: center;  
    Justify-content: center;  
    Transition: all 0.3s ease;  
    Cursor: pointer;  
    Position: relative;  
}

.file-upload-area:hover {  
    Border-color: \#2B5CE6;  
    Background-color: \#F7FAFC;  
}

.file-upload-area.drag-over {  
    Border-color: \#2B5CE6;  
    Background-color: \#EBF4FF;  
}

.upload-content {  
    Text-align: center;  
    Padding: 20px;  
}

.upload-icon {  
    Margin-bottom: 16px;  
}

.upload-main-text {  
    Font-size: 15px;  
    Font-weight: 500;  
    Color: \#1A202C;  
    Margin-bottom: 16px;  
}

.select-files-btn {  
    Background-color: \#2B5CE6;  
    Color: \#FFFFFF;  
    Font-family: ‘DM Sans’, sans-serif;  
    Font-size: 14px;  
    Font-weight: 500;  
    Border: none;  
    Border-radius: 8px;  
    Padding: 10px 24px;  
    Cursor: pointer;  
    Transition: all 0.2s ease;  
    Margin-bottom: 12px;  
}

.select-files-btn:hover {  
    Background-color: \#2348B8;  
    Transform: translateY(-1px);  
}

.select-files-btn:active {  
    Transform: translateY(0);  
}

.upload-formats {  
    Font-size: 12px;  
    Color: \#A0AEC0;  
    Margin-bottom: 4px;  
}

.upload-multiple {  
    Font-size: 12px;  
    Color: \#A0AEC0;  
}

/\* Preview Section \*/  
.preview-section {  
    Padding: 20px;  
    Display: none;  
}

.preview-section.active {  
    Display: block;  
}

.preview-title {  
    Font-size: 16px;  
    Font-weight: 600;  
    Color: \#1A202C;  
    Margin-bottom: 16px;  
}

.preview-grid {  
    Display: grid;  
    Grid-template-columns: repeat(2, 1fr);  
    Gap: 12px;  
}

.preview-item {  
    Position: relative;  
    Border: 2px solid \#6B8BF4;  
    Border-radius: 10px;  
    Padding: 20px;  
    Min-height: 150px;  
    Display: flex;  
    Align-items: center;  
    Justify-content: center;  
    Background-color: \#FFFFFF;  
    Overflow: hidden;  
}

.preview-item img {  
    Max-width: 100%;  
    Max-height: 200px;  
    Object-fit: contain;  
    Border-radius: 6px;  
}

.preview-placeholder {  
    Color: \#CBD5E0;  
    Font-size: 13px;  
    Text-align: center;  
}

.preview-delete {  
    Position: absolute;  
    Top: 8px;  
    Right: 8px;  
    Background-color: \#E53E3E;  
    Color: white;  
    Border: none;  
    Border-radius: 50%;  
    Width: 24px;  
    Height: 24px;  
    Display: flex;  
    Align-items: center;  
    Justify-content: center;  
    Cursor: pointer;  
    Font-size: 16px;  
    Transition: all 0.2s ease;  
    Opacity: 0;  
}

.preview-item:hover .preview-delete {  
    Opacity: 1;  
}

.preview-delete:hover {  
    Background-color: \#C53030;  
    Transform: scale(1.1);  
}

/\* Upload Button Container \*/  
.upload-button-container {  
    Padding: 20px;  
    Display: flex;  
    Justify-content: center;  
    Border-top: 1px solid \#E2E8F0;  
}

.upload-images-btn {  
    Background-color: \#31135D;  
    Color: \#FFFFFF;  
    Font-family: ‘DM Sans’, sans-serif;  
    Font-size: 14px;  
    Font-weight: 500;  
    Border: none;  
    Border-radius: 20px;  
    Padding: 8px 32px;  
    Min-width: 128px;  
    Height: 32px;  
    Cursor: pointer;  
    Transition: all 0.2s ease;  
}

.upload-images-btn:hover {  
    Background-color: \#240F46;  
    Box-shadow: 0 4px 8px rgba(49, 19, 93, 0.3);  
}

.upload-images-btn:active {  
    Transform: scale(0.98);  
}

.upload-images-btn:disabled {  
    Opacity: 0.5;  
    Cursor: not-allowed;  
}

/\* Modal Overlay \*/  
.modal-overlay {  
    Display: none;  
    Position: fixed;  
    Top: 0;  
    Left: 0;  
    Width: 100%;  
    Height: 100%;  
    Background-color: rgba(0, 0, 0, 0.5);  
    Z-index: 1000;  
    Align-items: center;  
    Justify-content: center;  
}

.modal-overlay.active {  
    Display: flex;  
}

/\* Modal Content \*/  
.modal-content {  
    Background-color: \#FFFFFF;  
    Border-radius: 12px;  
    Padding: 24px;  
    Max-width: 400px;  
    Width: 90%;  
    Box-shadow: 0 20px 25px \-5px rgba(0, 0, 0, 0.1), 0 10px 10px \-5px rgba(0, 0, 0, 0.04);  
    Position: relative;  
    Animation: modalSlideIn 0.3s ease;  
}

[Split Lease Team](mailto:splitleaseteam@gmail.com)// State management  
Let uploadedFiles \= \[\];  
Let currentDeleteIndex \= null;

// DOM Elements  
Const fileUploadArea \= document.getElementById(‘fileUploadArea’);  
Const fileInput \= document.getElementById(‘fileInput’);  
Const selectFilesBtn \= document.getElementById(‘selectFilesBtn’);  
Const previewSection \= document.getElementById(‘previewSection’);  
Const previewGrid \= document.getElementById(‘previewGrid’);  
Const uploadImagesBtn \= document.getElementById(‘uploadImagesBtn’);  
Const deleteModal \= document.getElementById(‘deleteModal’);  
Const modalClose \= document.getElementById(‘modalClose’);  
Const modalCancel \= document.getElementById(‘modalCancel’);  
Const modalDelete \= document.getElementById(‘modalDelete’);  
Const mainContainer \= document.querySelector(‘.listing-photos-submit’);

// Initialize  
Function init() {  
    setupEventListeners();  
    updateUI();  
}

// Setup Event Listeners  
Function setupEventListeners() {  
    // File input button  
    selectFilesBtn.addEventListener(‘click’, (e) \=\> {  
        e.stopPropagation();  
        fileInput.click();  
    });  
      
    // File input change  
    fileInput.addEventListener(‘change’, handleFileSelect);  
      
    // Drag and drop  
    fileUploadArea.addEventListener(‘click’, () \=\> fileInput.click());  
    fileUploadArea.addEventListener(‘dragover’, handleDragOver);  
    fileUploadArea.addEventListener(‘dragleave’, handleDragLeave);  
    fileUploadArea.addEventListener(‘drop’, handleDrop);  
      
    // Upload button  
    uploadImagesBtn.addEventListener(‘click’, handleUpload);  
      
    // Modal controls  
    modalClose.addEventListener(‘click’, closeModal);  
    modalCancel.addEventListener(‘click’, closeModal);  
    modalDelete.addEventListener(‘click’, confirmDelete);  
    deleteModal.addEventListener(‘click’, (e) \=\> {  
        If (e.target \=== deleteModal) closeModal();  
    });  
}

// Handle file selection  
Function handleFileSelect(e) {  
    Const files \= Array.from(e.target.files);  
    addFiles(files);  
}

// Handle drag over  
Function handleDragOver(e) {  
    e.preventDefault();  
    e.stopPropagation();  
    fileUploadArea.classList.add(‘drag-over’);  
}

// Handle drag leave  
Function handleDragLeave(e) {  
    e.preventDefault();  
    e.stopPropagation();  
    fileUploadArea.classList.remove(‘drag-over’);  
}

// Handle drop  
Function handleDrop(e) {  
    e.preventDefault();  
    e.stopPropagation();  
    fileUploadArea.classList.remove(‘drag-over’);  
      
    Const files \= Array.from(e.dataTransfer.files);  
    Const imageFiles \= files.filter(file \=\> file.type.startsWith(‘image/’));  
    addFiles(imageFiles);  
}

// Add files to state  
Function addFiles(files) {  
    Const validFiles \= files.filter(file \=\> {  
        Const validTypes \= \[‘image/jpeg’, ‘image/jpg’, ‘image/gif’, ‘image/png’\];  
        Return validTypes.includes(file.type);  
    });  
      
    validFiles.forEach(file \=\> {  
        Const reader \= new FileReader();  
        Reader.onload \= (e) \=\> {  
            uploadedFiles.push({  
                File: file,  
                Preview: e.target.result,  
                Name: [file.name](http://file.name)  
            });  
            updateUI();  
        };  
        reader.readAsDataURL(file);  
    });  
}

// Update UI  
Function updateUI() {  
    // Show/hide preview section  
    If (uploadedFiles.length \> 0\) {  
        previewSection.classList.add(‘active’);  
        mainContainer.classList.add(‘active’);  
        uploadImagesBtn.disabled \= false;  
    } else {  
        previewSection.classList.remove(‘active’);  
        mainContainer.classList.remove(‘active’);  
        uploadImagesBtn.disabled \= true;  
    }  
      
    // Render previews  
    renderPreviews();  
}

// Render preview grid  
Function renderPreviews() {  
    previewGrid.innerHTML \= ‘’;  
      
    uploadedFiles.forEach((fileData, index) \=\> {  
        Const previewItem \= document.createElement(‘div’);  
        previewItem.className \= ‘preview-item’;  
          
        Const img \= document.createElement(‘img’);  
        Img.src \= fileData.preview;  
        Img.alt \= [fileData.name](http://fileData.name);  
          
        Const deleteBtn \= document.createElement(‘button’);  
        deleteBtn.className \= ‘preview-delete’;  
        deleteBtn.innerHTML \= ‘×’;  
        deleteBtn.addEventListener(‘click’, (e) \=\> {  
            e.stopPropagation();  
            showDeleteModal(index);  
        });  
          
        previewItem.appendChild(img);  
        previewItem.appendChild(deleteBtn);  
        previewGrid.appendChild(previewItem);  
    });  
}

// Show delete modal  
Function showDeleteModal(index) {  
    currentDeleteIndex \= index;  
    deleteModal.classList.add(‘active’);  
    Document.body.style.overflow \= ‘hidden’;  
}

// Close modal  
Function closeModal() {  
    deleteModal.classList.remove(‘active’);  
    Document.body.style.overflow \= ‘’;  
    currentDeleteIndex \= null;  
}

// Confirm delete  
Function confirmDelete() {  
    If (currentDeleteIndex \!== null) {  
        uploadedFiles.splice(currentDeleteIndex, 1);  
        updateUI();  
        closeModal();  
    }  
}

// Handle upload  
Function handleUpload() {  
    If (uploadedFiles.length \=== 0\) return;  
      
    // Create FormData for upload  
    Const formData \= new FormData();  
    uploadedFiles.forEach((fileData, index) \=\> {  
        formData.append(\`file${index}\`, fileData.file);  
    });  
      
    // Here you would typically send to your server  
    console.log(‘Uploading files:’, uploadedFiles);  
    alert(\`Uploading ${uploadedFiles.length} file(s)...\`);  
      
    // Simulate upload success  
    setTimeout(() \=\> {  
        alert(‘Upload complete\!’);  
        uploadedFiles \= \[\];  
        fileInput.value \= ‘’;  
        updateUI();  
    }, 1000);  
}

// Initialize on page load  
document.addEventListener(‘DOMContentLoaded’, init);  
\</script\>

IMPLEMENTATION NOTES

1. FONT INTEGRATION  
2. The component uses DM Sans font family. Ensure you include the Google Fonts link in your HTML head:  
3. \<link href=”[https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700\&display=swap](https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap)” rel=”stylesheet”\>

2\. UPLOAD ICON  
The upload icon in the file upload area is created using SVG. You can replace it with:

- A custom image  
- \- An icon from a library like Font Awesome or Material Icons  
- \- A more detailed SVG illustration

3\. FILE VALIDATION  
The current implementation validates:

- File types: jpeg, jpg, gif, png  
- \- Multiple file selection enabled  
- You can extend validation to include:  
- \- Maximum file size  
- \- Minimum/maximum image dimensions  
- \- Total number of files  
4. STATE MANAGEMENT  
5. The component uses a simple JavaScript array to manage state. For production:  
6. \- Consider using a state management library (Redux, MobX)  
7. \- Implement proper error handling  
8. \- Add loading states during upload

5\. API INTEGRATION  
The handleUpload function currently logs to console. Replace with:

- Actual API endpoint call  
- \- Progress indicators  
- \- Success/error handling  
- \- File compression before upload (optional)

6\. RESPONSIVE BEHAVIOR  
The component is responsive with:

- 2-column grid on desktop  
- \- 1-column grid on mobile (\< 600px)  
- \- Adjusted modal layout for mobile

7\. ACCESSIBILITY IMPROVEMENTS  
Consider adding:

- ARIA labels for screen readers  
- \- Keyboard navigation support  
- \- Focus management for modal  
- \- Alt text for images

8\. BROWe Bubble element has several conditionals that control visibility and styling:

Conditional 1: Main Container Border  
When: “This Group is visible”  
Action: Border style set to “None”  
Implementation: Add/remove .active class to toggle border

Conditional 2: Delete Section Visibility  
When: “listing-photos-submit’s section is delete”  
Action: Show delete confirmation  
Implementation: Modal visibility controlled by .active class

Conditional 3: Upload Button State  
When: No files selected  
Action: Button disabled  
Implementation: disabled attribute on button element

ADDITIONAL STYLING VARIATIONS

You can customize the component by:

1. Changing Colors  
2. \- Modify CSS variables for primary/secondary colors  
3. \- Update button background colors  
4. \- Adjust border colors

2\. Adjusting Sizes

- Change preview grid columns (currently 2\)  
- \- Modify upload area height (currently 250px)  
- \- Adjust button sizes and padding

3\. Adding Animations

- File upload progress bars  
- \- Fade-in effects for previews  
- \- Loading spinners

4\. Enhancing Upload Area

- Add file size display  
- \- Show file names below previews  
- \- Add image cropping functionality

TESTING CHECKLIST

□ File selection via button works  
□ Drag and drop functionality works  
□ Multiple file upload works  
□ File type validation works  
□ Preview images display correctly  
□ Delete button shows on hover  
□ Delete modal opens correctly  
□ Delete confirmation removes file  
□ Upload button enables with files  
□ Upload button disabled without files  
□ Modal closes on cancel  
□ Modal closes on overlay click  
□ Responsive layout works on mobile  
□ All hover states work correctly  
□ Transitions are smooth

DEPLOYMENT CONSIDERATIONS

1. File Storage  
2. \- Configure server-side file storage (AWS S3, Azure Blob, etc.)  
3. \- Implement secure file naming  
4. \- Set up CDN for serving images

2\. Security

- Validate file types on server  
- \- Implement file size limits  
- \- Scan for malware  
- \- Use HTTPS for file uploads

3\. Performance

- Compress images before upload  
- \- Implement lazy loading for previews  
- \- Use image optimization services  
- \- Consider progressive upload for large files

4\. User Experience

- Add upload progress indicators  
- \- Show estimated time remaining  
- \- Allow pause/resume for large files  
- \- Provide clear error messages

This comprehensive guide provides everything needed to replicate the Bubble listing-photos-submit element in pure HTML, CSS, and JavaScript.