# Submit Listing Photos Component

A reusable React component for uploading multiple listing photos with drag-and-drop functionality, preview capabilities, and confirmation dialogs. Converted from a Bubble.io reusable element to a standalone React component.

## Features

- **Drag-and-Drop Upload**: Intuitive drag-and-drop interface for uploading images
- **Multiple File Support**: Upload up to 20 images at once
- **File Type Validation**: Accepts jpeg, jpg, gif, and png formats
- **Image Preview**: Real-time preview grid showing uploaded images
- **Delete Confirmation**: Modal confirmation before deleting photos
- **Responsive Design**: Mobile-friendly responsive layout
- **Clean UI**: Matches the original Bubble design specifications

## Demo

The component is set up with a demo page. Simply run the development server to see it in action:

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser to view the demo.

## Installation

1. Clone the repository:
```bash
git clone https://github.com/splitleasesharath/submit-listing-photos.git
cd submit-listing-photos
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

## Usage

### Basic Implementation

```jsx
import SubmitListingPhotos from './components/SubmitListingPhotos'

function App() {
  const [isOpen, setIsOpen] = useState(true)

  const handleClose = () => {
    setIsOpen(false)
  }

  const handleSuccess = () => {
    console.log('Photos uploaded successfully!')
  }

  return (
    <>
      {isOpen && (
        <SubmitListingPhotos
          listingId="your-listing-id"
          onClose={handleClose}
          onSuccess={handleSuccess}
        />
      )}
    </>
  )
}
```

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `listingId` | string | Yes | The ID of the listing to upload photos for |
| `onClose` | function | Yes | Callback function called when the modal is closed |
| `onSuccess` | function | No | Callback function called when upload is successful |

## Component Structure

```
src/
├── components/
│   ├── SubmitListingPhotos.jsx       # Main upload component
│   ├── SubmitListingPhotos.css       # Component styles
│   ├── DeletePhotoModal.jsx          # Delete confirmation modal
│   └── DeletePhotoModal.css          # Modal styles
├── App.jsx                            # Demo application
├── App.css                            # Demo styles
├── main.jsx                           # Entry point
└── index.css                          # Global styles
```

## Customization

### Styling

The component uses CSS files for styling. You can customize the appearance by modifying:

- `SubmitListingPhotos.css` - Main component styles
- `DeletePhotoModal.css` - Delete confirmation modal styles

### Color Palette

The component uses the following color scheme:

- Primary Blue: `#2B5CE6`
- Primary Dark: `#31135D`
- Border Gray: `#6B6B6B`
- Preview Border: `#6B8BF4`
- Error Red: `#E53E3E`

### Maximum File Count

To change the maximum number of files allowed, modify the limit in `SubmitListingPhotos.jsx`:

```jsx
if (uploadedFiles.length + validFiles.length > 20) {
  alert('Maximum 20 files allowed')
  return
}
```

## API Integration

The component includes a placeholder for API integration. Replace the simulated upload in the `handleUpload` function:

```jsx
// Replace this section in SubmitListingPhotos.jsx
try {
  const formData = new FormData()
  formData.append('listing_id', listingId)

  uploadedFiles.forEach((fileData, index) => {
    formData.append(`file${index}`, fileData.file)
  })

  // Add your actual API call here
  const response = await fetch('/api/listings/photos/upload', {
    method: 'POST',
    body: formData
  })

  const data = await response.json()

  if (data.success) {
    alert(`${uploadedFiles.length} file(s) uploaded successfully!`)
    // Reset and close
  }
} catch (error) {
  console.error('Upload failed:', error)
  alert('Failed to upload images')
}
```

## Backend Integration Example

Here's a sample backend endpoint structure (Node.js/Express):

```javascript
app.post('/api/listings/photos/upload', upload.array('photos', 20), async (req, res) => {
  try {
    const { listing_id } = req.body
    const files = req.files

    // Process and save files
    const uploadedPhotos = []

    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      // Upload to cloud storage (S3, Cloudinary, etc.)
      // Save to database
      uploadedPhotos.push(/* photo data */)
    }

    res.json({
      success: true,
      message: `${uploadedPhotos.length} photos uploaded successfully`,
      photos: uploadedPhotos
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Upload failed' })
  }
})
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used

- React 18.3.1
- Vite 6.0.3
- DM Sans Font (Google Fonts)

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Building for Production

```bash
npm run build
```

The build output will be in the `dist` directory.

## Original Design

This component was converted from a Bubble.io reusable element. The original design specifications and workflows are documented in the `listing photos reusable component` markdown files in this repository.

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues and questions, please open an issue on GitHub.
