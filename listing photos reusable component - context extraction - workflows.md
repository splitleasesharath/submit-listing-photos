LISTING PHOTOS SUBMIT REUSABLE ELEMENT \- COMPREHENSIVE TECHNICAL GUIDE

\====================  
OVERVIEW  
\====================

The “listing-photos-submit” is a reusable Bubble element designed to handle photo upload functionality for property listings. This component provides a complete workflow for uploading multiple images, displaying preview thumbnails, managing photo order, and deleting photos with confirmation dialogs.

\====================  
ELEMENT HIERARCHY & STRUCTURE  
\====================

Main Reusable Element: listing-photos-submit  
├── Type of content: Listing  
├── Data source: Parent group’s Listing  
│  
└── Child Elements:  
    │  
    ├── Group Listing (Main container)  
    │   ├── I: Close Create New Listing (Icon \- X button for closing)  
    │   │   └── Icon: Close (X)  
    │   │   └── Color: \#6F34BF  
    │   │  
    │   ├── Group Listing (Upload section container)  
    │   │   ├── Text: “Extract compressed files before accessing the pictures.”  
    │   │   ├── File Upload Input (FIUP: Listing Photos)  
    │   │   │   └── Accepts: jpeg, jpg, gif, png  
    │   │   │   └── Multiple files: Yes  
    │   │   └── “Select files” button  
    │   │  
    │   ├── Group Listing Preview of images (Preview section)  
    │   │   ├── Preview label  
    │   │   ├── Repeating Group: Current cell’s image  
    │   │   │   └── Displays: Current cell’s image (2 columns)  
    │   │   │   └── Image elements showing uploaded photos  
    │   │  
    │   └── G: upload images button  
    │       └── B: Upload Images (Primary action button)  
    │           └── Button type: Label  
    │           └── Label: “Upload Images”  
    │           └── Background: Success (\#3115BD)  
    │           └── Font color: Primary contrast (\#FFFFFF)  
    │  
    ├── \*P: Cancel Virtual Meetings (Hidden popup \- not used)  
    │  
    └── Group Listing \- Photos (Delete confirmation popup)  
        ├── I: Close Create New Listing (Close icon)  
        ├── Group Listing \- Photos (Delete dialog container)  
        │   ├── Delete icon  
        │   ├── Heading: “Delete this Photo”  
        │   ├── Text: “This action cannot be undone”  
        │   ├── Data display: listing-photos-submit’s Listing photo to delete’s Photo  
        │   └── Action buttons:  
        │       ├── Button “No” (Cancel \- white background)  
        │       └── Button “Delete Photo” (Confirm \- red background)

\====================  
CUSTOM STATES  
\====================

Element: listing-photos-submit

1. Listing photo to delete  
2.    \- Type: Listing \- Photos  
3.    \- Purpose: Stores the photo object that user wants to delete  
4.    \- Used in: Delete confirmation workflow

\====================  
WORKFLOWS \- COMPLETE CHRONOLOGICAL BREAKDOWN  
\====================

WORKFLOW 1: “B: Upload Images is clicked”  
───────────────────────────────────────────  
Trigger: When button “B: Upload Images” is clicked  
Condition: None (Always runs when clicked)

Step 1: Schedule API Workflow create-each-listing-photo  
   Action Type: Schedule API Workflow  
   API Workflow Name: create-each-listing-photo  
   Parameters:

- Listing (Listing): Parent group’s Listing  
-    \- times (number): 1  
-    \- list of photos (List of images): FIUP: Listing Photos’s value  
-    Scheduled date: Current date/time (immediate execution)  
-    Ignore privacy rules: Yes  
-    Purpose: Schedules backend workflow to process and save each uploaded photo to the listing  
-      
- Step 2: Trigger Alerts General SUCCESS  
-    Action Type: Trigger custom event  
-    Custom Event: Alerts General  
-    Parameters:  
-    \- title: \[Success message for photo upload\]  
-    \- content: \[Optional details\]  
-    \- alert type: “success”  
-    \- Show on Live?: yes  
-    Purpose: Shows success toast notification to user  
-      
- Step 3: Hide ♻️💥 listing-photos-submit  
-    Action Type: Hide element  
-    Element: listing-photos-submit (the entire reusable element)  
-    Purpose: Closes the photo upload interface after successful upload  
-      
- Step 4: Reset relevant inputs  
-    Action Type: Reset inputs  
-    Purpose: Clears the file upload input and any temporary data

WORKFLOW 2: “B: Yes delete photo is clicked”  
───────────────────────────────────────────  
Trigger: When button “B: Yes delete photo” (labeled “Delete Photo”) is clicked  
Condition: None

Step 1: Make changes to Listing… TO REFER BACK  
   Action Type: Make changes to a thing  
   Thing to change: \[Listing object \- to be determined from workflow details\]  
   Purpose: Updates listing metadata before photo deletion (possibly logging or reference)  
     
Step 2: Updating Sort order \- Make changes to Listing \- Photos  
   Action Type: Make changes to a list of things  
   Type of things: Listing \- Photo  
   List to change: Result of step 1 (Make changes to Listing…)’s Listing \- Photos:sorted by SortOrder:items from \#Parent group’s Listing \- Photo’s SortOrder from \#Parent group’s Listing \- Photo’s SortOrder  
   Field to change:

- SortOrder \= This Listing \- Photo’s SortOrder \- 1  
-    Purpose: Decrements the sort order of all photos that come after the deleted photo to maintain sequential ordering  
-    Condition: None (runs every time)  
-      
- Step 3: Updating toggle main photo \- Make changes to Listing \- Photos  
-    Action Type: Make changes to a thing  
-    Type of thing: Listing \- Photos  
-    Purpose: If the deleted photo was the main photo, updates another photo to become the main photo  
-    Condition: Conditional logic to check if deleted photo was main  
-      
- Step 4: Delete Listing \- Photos  
-    Action Type: Delete a thing  
-    Thing to delete: Listing \- Photos object (the photo being deleted)  
-    Purpose: Permanently removes the photo from the database  
-      
- Step 5: Trigger Alerts General INFORMATION  
-    Action Type: Trigger custom event  
-    Custom Event: Alerts General  
-    Parameters:  
-    \- title: \[Information message about deletion\]  
-    \- alert type: “information”  
-    \- Show on Live?: yes  
-    Purpose: Shows informational toast notification confirming deletion  
-      
- Step 6: Reset ♻️💥 listing-photos-submit  
-    Action Type: Reset element  
-    Element: listing-photos-submit  
-    Purpose: Clears any temporary states and data in the reusable element  
-      
- Step 7: Hide ♻️💥 listing-photos-submit  
-    Action Type: Hide element  
-    Element: listing-photos-submit  
-    Purpose: Closes the photo management interface

WORKFLOW 3: “I: Close Create New Listing is clicked” (First instance)  
───────────────────────────────────────────────────────────────────  
Trigger: When icon “I: Close Create New Listing” (X button in top right) is clicked  
Condition: None

Step 1: Hide ♻️💥 listing-photos-submit  
   Action Type: Hide element  
   Element: listing-photos-submit  
   Purpose: Closes the photo upload interface when user clicks X

WORKFLOW 4: “I: Close Create New Listing is clicked” (Second instance)  
───────────────────────────────────────────────────────────────────  
Trigger: When icon “I: Close Create New Listing” (X button on delete popup) is clicked  
Condition: None

Step 1: Hide ♻️💥 listing-photos-submit  
   Action Type: Hide element  
   Element: listing-photos-submit  
   Purpose: Closes the delete confirmation popup when user clicks X

CUSTOM EVENT: “Alerts General is triggered”  
───────────────────────────────────────────  
Trigger: Custom event  
Event Name: Alerts General  
Parameters:

- Title (text, required)  
- \- content (text, optional)  
- \- time (ms) (number, optional)  
- \- alert type (Alert Type, optional)  
- \- Show on Live? (yes/no, optional)

Conditional Steps (Only one executes based on alert type):

Step 1: Custom Toast ERROR  
   Action Type: Show toast message  
   Style: Error  
   Condition: alert type is “error” AND Show on Live? Is yes  
   Purpose: Displays error message in red toast  
     
Step 2: Custom Toast INFORMATION  
   Action Type: Show toast message  
   Style: Information  
   Condition: alert type is “information” AND Show on Live? Is yes  
   Purpose: Displays informational message in blue toast  
     
Step 3: Custom Toast WARNING  
   Action Type: Show toast message  
   Style: Warning  
   Condition: alert type is “warning” AND Show on Live? Is yes  
   Purpose: Displays warning message in yellow/orange toast  
     
Step 4: Custom Toast SUCCESS  
   Action Type: Show toast message  
   Style: Success  
   Condition: alert type is “success” AND Show on Live? Is yes  
   Purpose: Displays success message in green toast  
     
Step 5: Custom Toast EMPTY ALERT TYPE  
   Action Type: Show toast message  
   Style: Default  
   Condition: alert type is empty AND Show on Live? Is yes  
   Purpose: Displays default toast when no type specified  
     
Step 6: Custom Toast Version-Test ONLY  
   Action Type: Show toast message  
   Style: \[Test version style\]  
   Condition: isn’t live version is yes AND formatted as number is 0  
   Purpose: Shows toast messages only in test/development environment

\====================  
BACKEND API WORKFLOW  
\====================

API Workflow: create-each-listing-photo  
Purpose: Backend workflow that processes each uploaded photo and creates Listing \- Photos records  
Parameters:

- Listing (Listing): The listing to attach photos to  
- \- times (number): Counter for recursive calls (starts at 1\)  
- \- list of photos (List of images): Array of uploaded image files

Expected Logic (Backend):

1. Takes the photo at index \[times\] from list of photos  
2. 2\. Creates a new “Listing \- Photos” record with:  
3.    \- Photo: Current image from list  
4.    \- Listing: Linked to provided listing parameter  
5.    \- SortOrder: times (for ordering)  
6.    \- IsMain: true if times \= 1, false otherwise  
7. 3\. If times \< list of photos:count  
8.    \- Recursively schedules create-each-listing-photo with times \+ 1  
9. 4\. Returns when all photos processed

\====================  
DATA STRUCTURE  
\====================

Data Type: Listing  
Fields used:

- \[ID\] (unique identifier)  
- \- Photos (List of Listing \- Photos)  
- \- \[Other listing fields\]

Data Type: Listing \- Photos  
Fields:

- Photo (image)  
- \- Listing (Listing \- relationship)  
- \- SortOrder (number) \- Determines display order  
- \- IsMain (yes/no) \- Indicates if this is the primary/featured photo  
- \- \[Other photo metadata fields\]

\====================  
CONDITIONAL VISIBILITY  
\====================

Element: Group Listing \- Photos (Delete confirmation popup)  
Visibility Condition: listing-photos-submit’s Listing photo to delete is not empty  
Result: Popup only shows when a photo has been selected for deletion

Element: B: Upload Images button  
Conditional: Has 3 conditional formatting rules

- Likely controls enabled/disabled state based on whether files are selected  
- \- May control visibility or styling

\====================  
IMPLEMENTATION GUIDE \- CODE REPLICATION  
\====================

To replicate this element outside of Bubble, you’ll need the following components:

\#\#\# FRONTEND COMPONENTS

1. Main Container Component (listing-photos-submit)  
2.    \- Props:  
3.      \* listingId: string (ID of the listing)  
4.      \* onClose: function (callback when closing)  
5.      \* isVisible: boolean (controls display)

2\. File Upload Section

- HTML5 file input with attributes:  
-      \* accept=”image/jpeg,image/jpg,image/gif,image/png”  
-      \* multiple=”true”  
-    \- Drag & drop zone for better UX  
-    \- Preview thumbnails in 2-column grid  
-    \- File validation (size, type, count limits)

3\. Upload Button

- Disabled state when no files selected  
-    \- Loading state during upload  
-    \- Success/error feedback

4\. Delete Confirmation Modal

- State: photoToDelete (object or null)  
-    \- Shows when photoToDelete is set  
-    \- Displays photo thumbnail and confirmation text  
-    \- “No” and “Delete Photo” buttons

5\. Close Button (X icon)

- Position: absolute top-right  
-    \- Closes entire component  
6. Toast Notification System  
7.    \- Types: success, error, warning, information  
8.    \- Auto-dismiss with configurable timeout  
9.    \- Parameters: title, content, type, showOnLive

\#\#\# STATE MANAGEMENT

Local Component State:  
\`\`\`javascript  
{  
  selectedFiles: File\[\],  
  previewUrls: string\[\],  
  isUploading: boolean,  
  photoToDelete: Photo | null,  
  existingPhotos: Photo\[\]  
}  
\`\`\`

\#\#\# WORKFLOW IMPLEMENTATION

\#\#\#\# Workflow 1: Upload Photos  
\`\`\`javascript  
Async function handleUploadImages() {  
  // Step 1: Validate files selected  
  If (selectedFiles.length \=== 0\) {  
    showToast(‘Please select files to upload’, ‘warning’);  
    Return;  
  }  
    
  setIsUploading(true);  
    
  Try {  
    // Step 2: Upload each file  
    Const uploadPromises \= selectedFiles.map((file, index) \=\>   
      uploadPhoto({  
        listingId: listingId,  
        File: file,  
        sortOrder: existingPhotos.length \+ index \+ 1,  
        isMain: existingPhotos.length \=== 0 && index \=== 0  
      })  
    );  
      
    Await Promise.all(uploadPromises);  
      
    // Step 3: Show success message  
    showToast(‘Photos uploaded successfully’, ‘success’);  
      
    // Step 4: Reset and close  
    resetForm();  
    onClose();  
      
  } catch (error) {  
    showToast(‘Upload failed: ‘ \+ error.message, ‘error’);  
  } finally {  
    setIsUploading(false);  
  }  
}  
\`\`\`

\#\#\#\# Workflow 2: Delete Photo  
\`\`\`javascript  
Async function handleDeletePhoto(photo) {  
  Try {  
    // Step 1: Update sort order for remaining photos  
    Const photosToUpdate \= existingPhotos  
      .filter(p \=\> p.sortOrder \> photo.sortOrder)  
      .map(p \=\> ({  
        …p,  
        sortOrder: p.sortOrder \- 1  
      }));  
      
    Await Promise.all(\[  
      // Step 2: Update sort orders  
      …photosToUpdate.map(p \=\> updatePhoto(p)),  
        
      // Step 3: Handle main photo logic  
      photo.isMain && existingPhotos.length \> 1   
        ? updatePhoto({   
            Id: existingPhotos.find(p \=\> [p.id](http://p.id) \!== [photo.id](http://photo.id)).id,   
            isMain: true   
          })  
        : [Promise.st](http://Promise.st) one photo is marked as main if photos exist  
7\. Optimistic Updates: Update UI immediately while API calls process  
8\. Accessibility: Proper ARIA labels, keyboard navigation support  
9\. Mobile Responsive: Touch-friendly interactions, responsive grid

10. Image Optimization: Compress/resize images before upload if needed

\#\#\# TESTING SCENARIOS

1. Upload single photo  
2. 2\. Upload multiple photos (batch)  
3. 3\. Delete first photo (main photo)  
4. 4\. Delete middle photo (check sort order updates)  
5. 5\. Delete last photo  
6. 6\. Close during upload (cancel operations)  
7. 7\. Network error during upload  
8. 8\. Invalid file type selection  
9. 9\. Maximum file size exceeded  
10. 10\. Close without uploading (cancel)