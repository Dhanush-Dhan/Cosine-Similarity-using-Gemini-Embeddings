# Cosine Similarity Calculator with Gemini Embeddings

A full-stack React application that calculates and displays cosine similarity between text strings using Google's Gemini Embedding 2 model and a vector database.

## Features

✨ **Dynamic Text Input** - Add multiple text strings dynamically  
🔍 **Gemini Embeddings** - Generate embeddings using Google's Gemini Embedding 2 model  
💾 **Vector Database** - Store text and embeddings in-memory vector database  
📊 **Pairwise Similarity** - Calculate and display all pairwise cosine similarity scores  
📈 **Sorted Results** - View similarities sorted from highest to lowest  
🎯 **Individual Comparisons** - Select any two texts to compare their similarity  
🎨 **Beautiful UI** - Clean and intuitive interface with real-time visualizations  

## Project Structure

```
cosine-similarity/
├── backend/
│   ├── server.js           # Express server and API endpoints
│   ├── package.json        # Backend dependencies
│   └── .env                # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TextInput.jsx           # Text input component
│   │   │   ├── TextList.jsx            # Display stored texts
│   │   │   ├── SimilarityComparator.jsx # Compare two texts
│   │   │   └── SimilarityResults.jsx   # Display all similarities
│   │   ├── App.jsx         # Main application component
│   │   ├── main.jsx        # React entry point
│   │   └── index.css       # Styling
│   ├── index.html          # HTML entry point
│   ├── vite.config.js      # Vite configuration
│   └── package.json        # Frontend dependencies
├── .env                    # Environment variables (root)
└── README.md              # This file
```

## Prerequisites

- **Node.js** (v16 or higher)
- **npm** (v7 or higher)
- **Google AI API Key** for Gemini embeddings

## Getting Started

### 1. Get Your Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com)
2. Click "Get API key"
3. Create a new API key
4. Copy the API key

### 2. Setup Environment Variables

Update the `.env` file in the root directory with your Gemini API key:

```bash
VITE_GEMINI_API_KEY=your_actual_api_key_here
BACKEND_PORT=5000
NODE_ENV=development
VITE_API_BASE_URL=http://localhost:5000/api
```

Also update `backend/.env`:

```bash
VITE_GEMINI_API_KEY=your_actual_api_key_here
BACKEND_PORT=5000
NODE_ENV=development
```

### 3. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 4. Run the Application

**Start the Backend Server:**
```bash
cd backend
npm start
# or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:5000`

**Start the Frontend (in a new terminal):**
```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

## Usage

### Adding Texts

1. Enter your text strings in the "Add Text Strings" panel
2. Click "+ Add Another Text" to add more input fields
3. Click "Generate Embeddings" to process the texts
4. Each text will be embedded using the Gemini Embedding 2 model

### Viewing Stored Texts

- All added texts appear in the "Stored Texts" panel
- Click "Delete" to remove individual texts
- Click "Clear All Data" to remove all texts at once

### Comparing Texts

1. Select two different texts from the dropdowns in the "Compare Pair" panel
2. Click "Compare" to calculate their similarity
3. View the cosine similarity score and visual representation

### Viewing All Similarities

- The "All Pairwise Similarities" section displays:
  - Every possible pair of texts
  - Their cosine similarity scores
  - Scores sorted from highest to lowest
  - Color-coded similarity levels

## API Endpoints

### POST `/api/add-text`
Add new texts and generate their embeddings

**Request:**
```json
{
  "texts": ["text 1", "text 2", "text 3"]
}
```

**Response:**
```json
{
  "message": "Texts added successfully",
  "count": 3,
  "results": [...],
  "totalInDatabase": 3
}
```

### GET `/api/database`
Get all stored texts (without embeddings)

**Response:**
```json
{
  "count": 3,
  "items": [
    {
      "id": "...",
      "text": "...",
      "createdAt": "..."
    }
  ]
}
```

### POST `/api/similarity`
Calculate similarity between two specific texts

**Request:**
```json
{
  "textId1": "id1",
  "textId2": "id2"
}
```

**Response:**
```json
{
  "text1": "...",
  "text2": "...",
  "similarity": 0.8542
}
```

### POST `/api/all-similarities`
Get all pairwise similarities sorted by score

**Response:**
```json
{
  "totalPairs": 3,
  "similarities": [
    {
      "text1": "...",
      "text2": "...",
      "similarity": 0.95,
      "id1": "...",
      "id2": "..."
    }
  ]
}
```

### DELETE `/api/delete/:id`
Delete a specific text

### DELETE `/api/clear-database`
Clear all stored texts

## Similarity Score Interpretation

- **0.9 - 1.0**: 🟢 Highly Similar
- **0.7 - 0.9**: 🔵 Very Similar
- **0.5 - 0.7**: 🟡 Moderately Similar
- **0.3 - 0.5**: 🟠 Somewhat Similar
- **0.0 - 0.3**: 🔴 Dissimilar

## Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client for API calls
- **CSS3** - Styling with gradients and animations

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Google Generative AI SDK** - Gemini API integration
- **CORS** - Cross-origin resource sharing

### AI/ML
- **Gemini Embedding 2** - Text embeddings
- **Cosine Similarity** - Text similarity metric

## How Cosine Similarity Works

Cosine similarity measures the similarity between two vectors (embeddings) by calculating the cosine of the angle between them:

```
Similarity = (A · B) / (||A|| × ||B||)
```

Where:
- A · B is the dot product
- ||A|| and ||B|| are the magnitudes of the vectors
- Result ranges from 0 (completely dissimilar) to 1 (identical)

## Features Detailed

### Dynamic Text Management
- Add unlimited number of texts
- Real-time embedding generation
- In-memory vector database storage
- Delete individual texts or clear entire database

### Visual Representation
- Color-coded similarity bars
- Sorted results for easy scanning
- Responsive grid layout
- Real-time statistics

### User Experience
- Loading indicators
- Error messages
- Success notifications
- Keyboard shortcuts (Ctrl+Enter)
- Mobile responsive design

## Performance Considerations

- In-memory database (suitable for demos and testing)
- For production, consider using:
  - **Pinecone** - Managed vector database
  - **Supabase** - PostgreSQL with pgvector
  - **Weaviate** - Open-source vector database
  - **Milvus** - Scalable vector database

## Troubleshooting

### "API Key Error"
- Verify your API key is correct in `.env`
- Ensure your API key has permissions for embeddings

### "CORS Error"
- Make sure backend is running on port 5000
- Check that frontend API URL in `.env` is correct

### "Embedding Generation Failed"
- Check API rate limits
- Verify text is not empty
- Ensure network connection is stable

## Future Enhancements

- 🌍 Multi-language support
- 📊 Advanced visualizations (t-SNE, UMAP)
- 💾 Persistent database integration
- 🔐 User authentication
- 📤 Export results to CSV/JSON
- 🎯 Batch similarity calculations
- 📱 Mobile app version
- 🔄 Real-time collaboration

## License

MIT

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review API documentation at [Google AI Studio](https://aistudio.google.com)
3. Check console logs for detailed error messages

## Author

Created with ❤️ using React and Gemini API

---

**Note:** This application uses an in-memory vector database. For production use, consider integrating with a persistent vector database solution.
