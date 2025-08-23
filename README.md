# DSA Sorting Algorithm Visualizer

An interactive web application that visualizes different sorting algorithms in real-time, built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## 🚀 Features

- **5 Sorting Algorithms**: Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, and Quick Sort
- **Real-time Visualization**: Watch algorithms sort arrays step by step with animated bars
- **Interactive Controls**: Adjust array size, sorting speed, and generate new arrays
- **Performance Metrics**: Track comparisons and swaps in real-time
- **Educational Content**: Learn about time complexity, space complexity, and algorithm stability
- **Responsive Design**: Works on desktop and mobile devices
- **Beautiful UI**: Modern glassmorphism design with smooth animations

## 🛠️ Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React.js** - User interface library
- **Styled Components** - CSS-in-JS styling
- **Axios** - HTTP client for API calls

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dsa-sorting-visualizer
   ```

2. **Install dependencies**
   ```bash
   # Install server dependencies
   npm install
   
   # Install client dependencies
   npm run install-client
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   NODE_ENV=development
   ```

4. **Run the application**
   ```bash
   # Development mode (runs both server and client)
   npm run dev
   
   # Or run separately:
   # Terminal 1: Start server
   npm run server
   
   # Terminal 2: Start client
   npm run client
   ```

5. **Open your browser**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🎯 Usage

1. **Generate Array**: Click "Generate New Array" to create a new random array
2. **Adjust Settings**: Use sliders to change array size and sorting speed
3. **Choose Algorithm**: Select from 5 different sorting algorithms
4. **Watch & Learn**: Observe how each algorithm progresses step by step
5. **Analyze Performance**: Monitor comparisons and swaps in real-time

## 📊 Supported Algorithms

| Algorithm | Time Complexity | Space Complexity | Stability |
|-----------|----------------|------------------|-----------|
| Bubble Sort | O(n²) | O(1) | Stable |
| Selection Sort | O(n²) | O(1) | Unstable |
| Insertion Sort | O(n²) | O(1) | Stable |
| Merge Sort | O(n log n) | O(n) | Stable |
| Quick Sort | O(n log n) | O(log n) | Unstable |

## 🏗️ Project Structure

```
dsa-sorting-visualizer/
├── client/                 # React frontend
│   ├── public/            # Static files
│   ├── src/               # Source code
│   │   ├── components/    # React components
│   │   ├── utils/         # Utility functions
│   │   ├── App.js         # Main app component
│   │   └── index.js       # Entry point
│   └── package.json       # Frontend dependencies
├── server/                # Node.js backend
│   └── index.js          # Express server
├── package.json           # Backend dependencies
└── README.md             # Project documentation
```

## 🔧 Available Scripts

- `npm run dev` - Start both server and client in development mode
- `npm run server` - Start only the backend server
- `npm run client` - Start only the React frontend
- `npm run build` - Build the React app for production
- `npm start` - Start the production server

## 🌟 Learning Benefits

This visualizer helps students understand:
- **Algorithm Behavior**: See how different algorithms approach the same problem
- **Performance Characteristics**: Visualize time complexity differences
- **Step-by-step Execution**: Understand the internal workings of each algorithm
- **Comparison Analysis**: Compare efficiency between different approaches

## 🎨 Customization

- **Colors**: Modify the color scheme in `SortingVisualizer.js`
- **Speed**: Adjust the default sorting speed in `App.js`
- **Array Size**: Change the default and maximum array sizes
- **Algorithms**: Add new sorting algorithms by extending the switch statement

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built for educational purposes
- Inspired by various DSA visualization tools
- Uses modern web technologies for optimal learning experience

## 📞 Support

If you have any questions or need help:
- Create an issue in the repository
- Check the documentation
- Review the code comments

---

**Happy Learning! 🎓✨**
