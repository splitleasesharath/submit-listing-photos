import React, { useState } from 'react'
import SubmitListingPhotos from './components/SubmitListingPhotos'
import './App.css'

function App() {
  const [isOpen, setIsOpen] = useState(true)

  const handleClose = () => {
    setIsOpen(false)
  }

  const handleSuccess = () => {
    console.log('Photos uploaded successfully!')
  }

  const handleReopen = () => {
    setIsOpen(true)
  }

  return (
    <div className="app">
      <h1>Submit Listing Photos - Demo</h1>
      <p className="subtitle">A reusable React component for uploading listing photos</p>

      {!isOpen && (
        <button className="reopen-btn" onClick={handleReopen}>
          Open Upload Modal
        </button>
      )}

      {isOpen && (
        <SubmitListingPhotos
          listingId="demo-listing-123"
          onClose={handleClose}
          onSuccess={handleSuccess}
        />
      )}
    </div>
  )
}

export default App
