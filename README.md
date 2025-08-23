# DSA Visualizer — Unified README

> This single README consolidates all individual module READMEs and examples into one place.

## Table of Contents
- [Overview](#overview)
- [Modules & Guides](#modules--guides)
- [Demo Examples](#demo-examples)
- [Setup & Running Locally](#setup--running-locally)
- [Contributing](#contributing)
- [License](#license)

## Overview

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

## Modules & Guides


### Recursion Backtracking

# Recursion & Backtracking Visualizer

A comprehensive visualization tool for understanding recursion and backtracking algorithms with interactive step-by-step animations.

## Features

### 1. Factorial Recursion
- **Visualization**: Tree-like structure showing recursive calls
- **Algorithm**: n! = n × (n-1)!
- **Base Case**: When n ≤ 1, return 1
- **Recursive Case**: n × factorial(n-1)

### 2. Fibonacci Recursion
- **Visualization**: Tree structure with multiple recursive branches
- **Algorithm**: F(n) = F(n-1) + F(n-2)
- **Base Cases**: F(0) = 0, F(1) = 1
- **Recursive Case**: F(n-1) + F(n-2)

### 3. Tower of Hanoi
- **Visualization**: Three towers with colored disks
- **Algorithm**: Recursive solution for moving n disks
- **Rules**: 
  - Only one disk can be moved at a time
  - Larger disk cannot be placed on smaller disk
  - Use auxiliary tower for intermediate moves

### 4. N-Queens Backtracking
- **Visualization**: N×N chessboard with queen placements
- **Algorithm**: Backtracking to place N queens safely
- **Constraints**: No two queens can attack each other
- **Backtracking**: Remove invalid placements and try alternatives

### 5. Maze Solver Backtracking
- **Visualization**: Grid-based maze with path finding
- **Algorithm**: DFS with backtracking
- **Features**: 
  - Random maze generation
  - Start (🚀) and end (🏁) points
  - Visual path tracking
  - Backtracking visualization

### 6. Sudoku Solver Backtracking
- **Visualization**: 9×9 Sudoku grid
- **Algorithm**: Backtracking with constraint checking
- **Features**: 
  - Random puzzle generation
  - Row, column, and 3×3 box validation
  - Step-by-step solution process

## How to Use

1. **Select Algorithm**: Choose from the dropdown menu
2. **Set Input Value**: Enter appropriate value (e.g., 5 for factorial)
3. **Run Algorithm**: Click "Run Algorithm" to start visualization
4. **Adjust Speed**: Use slider to control animation speed (500ms - 3000ms)
5. **Reset**: Clear visualization and start over

## Technical Implementation

### State Management
- React hooks for component state
- Async/await for step-by-step animations
- Real-time visualization updates

### Styling
- Styled-components for dynamic styling
- Responsive design with glassmorphism effects
- Color-coded visual elements for different states

### Animation System
- Configurable animation speed
- Smooth transitions between states
- Visual feedback for current operations

## Educational Benefits

- **Visual Learning**: See algorithms in action
- **Step-by-Step**: Understand each recursive call
- **Backtracking**: Visualize decision points and reversals
- **Interactive**: Control execution speed and reset
- **Real-time Logging**: Track algorithm progress

## Browser Compatibility

- Modern browsers with ES6+ support
- React 18+ compatible
- Styled-components v6+

## Getting Started

1. Navigate to `/recursion-backtracking` route
2. Select an algorithm from the dropdown
3. Enter input value
4. Click "Run Algorithm" to start visualization
5. Observe the step-by-step execution
6. Use speed controls to adjust animation pace

## Algorithm Complexity

- **Factorial**: O(n) time, O(n) space
- **Fibonacci**: O(2^n) time, O(n) space
- **Tower of Hanoi**: O(2^n) time, O(n) space
- **N-Queens**: O(n!) time, O(n²) space
- **Maze Solver**: O(4^(n²)) time, O(n²) space
- **Sudoku Solver**: O(9^(n²)) time, O(n²) space

## Future Enhancements

- Additional recursion algorithms (merge sort, quick sort)
- More backtracking problems (graph coloring, subset sum)
- Performance metrics and comparisons
- Export visualization as GIF/video
- Collaborative solving modes


### Dynamic Programming

# Dynamic Programming Visualizer

A comprehensive visualization tool for understanding dynamic programming algorithms through step-by-step table building and animations.

## Features

### 1. Fibonacci Sequence
- **Input**: A positive integer n
- **Output**: The nth Fibonacci number
- **Visualization**: Shows the DP table being built step by step
- **Example**: Input "8" shows the sequence [0, 1, 1, 2, 3, 5, 8, 13, 21]

### 2. Longest Common Subsequence (LCS)
- **Input**: Two strings separated by comma
- **Output**: The length of the longest common subsequence
- **Visualization**: 2D DP table showing how characters are compared
- **Example**: Input "ABCDGH, AEDFHR" shows the LCS calculation

### 3. 0/1 Knapsack Problem
- **Input**: Weights and values separated by colon, each group separated by comma
- **Output**: Maximum value that can be achieved within weight capacity
- **Visualization**: 2D DP table showing item inclusion/exclusion decisions
- **Example**: Input "1,3,4,5: 1,4,5,7" shows weights [1,3,4,5] and values [1,4,5,7]

### 4. Edit Distance
- **Input**: Two strings separated by comma
- **Output**: Minimum operations (insert, delete, replace) to convert one string to another
- **Visualization**: 2D DP table showing operation costs
- **Example**: Input "horse, ros" shows the edit distance calculation

## How to Use

1. **Select Algorithm**: Choose from the dropdown menu
2. **Enter Input**: Follow the format specified in the placeholder text
3. **Start Visualization**: Click the "Start Visualization" button
4. **Watch Progress**: Observe the step-by-step table building
5. **Understand Steps**: Read the explanation for each step in the right panel

## Technical Details

- **Time Complexity**: Varies by algorithm (O(n) to O(m*n))
- **Space Complexity**: Varies by algorithm (O(n) to O(m*n))
- **Animation Speed**: 1 second per step for clear understanding
- **Responsive Design**: Works on desktop and mobile devices

## Educational Benefits

- **Visual Learning**: See how DP tables are constructed
- **Step-by-Step**: Understand each decision in the algorithm
- **Real-time Feedback**: Watch the current cell being processed
- **Algorithm Comparison**: Switch between different DP problems easily

## Implementation Notes

- Built with React and styled-components
- Uses async/await for smooth animations
- Maintains state for current step and table history
- Provides detailed explanations for each algorithmic step
- Includes error handling for invalid inputs

## Future Enhancements

- Add more DP algorithms (Coin Change, Matrix Chain Multiplication)
- Include recursive vs iterative comparison
- Add performance metrics and timing
- Support for custom input validation
- Export visualization as images or videos


### Hashmap

# HashMap Visualizer

A comprehensive visualization tool for understanding hash table data structures, operations, and collision handling through interactive demonstrations.

## Features

### 1. Hash Table Operations
- **Insert**: Add key-value pairs with collision visualization
- **Search**: Find keys with step-by-step hash calculation
- **Delete**: Remove keys from the hash table
- **Update**: Modify existing key values

### 2. Multiple Hash Functions
- **Simple Hash**: Basic modulo-based hash function
- **DJB2 Hash**: Fast hash function with good distribution
- **SDBM Hash**: Hash function with excellent avalanche properties

### 3. Interactive Visualization
- **Real-time bucket highlighting** during operations
- **Collision indicators** showing multiple items in buckets
- **Step-by-step operation explanations**
- **Visual feedback** for current operations

### 4. Advanced Features
- **Configurable table size** (5-20 buckets)
- **Load factor calculation** and monitoring
- **Collision statistics** and tracking
- **Operation history** with timestamps
- **Random data generation** for testing

## How to Use

### Basic Operations
1. **Set Table Size**: Choose between 5-20 buckets
2. **Select Hash Function**: Pick from three different algorithms
3. **Insert Data**: Enter key-value pairs to add to the table
4. **Search Keys**: Find specific keys in the hash table
5. **Delete Keys**: Remove keys from the table

### Advanced Features
- **Generate Random Data**: Automatically populate with sample data
- **Clear All**: Reset the entire hash table
- **Monitor Statistics**: Watch load factor and collision counts
- **Track Operations**: View recent operation history

## Hash Functions Explained

### Simple Hash
```
hash = sum(character_codes) % table_size
```
- **Pros**: Easy to understand, fast for small strings
- **Cons**: Poor distribution, many collisions
- **Use Case**: Educational purposes, simple implementations

### DJB2 Hash
```
hash = ((hash << 5) + hash) + character_code
```
- **Pros**: Excellent distribution, fast computation
- **Cons**: Slightly more complex
- **Use Case**: Production systems, general-purpose hashing

### SDBM Hash
```
hash = character_code + (hash << 6) + (hash << 16) - hash
```
- **Pros**: Very good avalanche properties, uniform distribution
- **Cons**: More complex, slightly slower
- **Use Case**: When collision resistance is critical

## Technical Details

### Time Complexity
- **Insert**: O(1) average, O(n) worst case (with collisions)
- **Search**: O(1) average, O(n) worst case (with collisions)
- **Delete**: O(1) average, O(n) worst case (with collisions)

### Space Complexity
- **Storage**: O(n) where n is the number of key-value pairs
- **Overhead**: Minimal per bucket

### Collision Handling
- **Chaining**: Multiple items stored in linked lists within buckets
- **Visual Indicators**: Red highlighting and collision counters
- **Statistics**: Real-time collision monitoring

## Educational Benefits

### Visual Learning
- **See hash calculations** in real-time
- **Understand collision patterns** with different hash functions
- **Observe load factor** impact on performance
- **Learn bucket distribution** strategies

### Interactive Experimentation
- **Test different table sizes** and observe effects
- **Compare hash functions** side by side
- **Experiment with collision scenarios**
- **Understand trade-offs** between space and performance

### Real-world Applications
- **Database indexing** and key-value stores
- **Caching systems** and lookup tables
- **Programming language** data structures
- **Network routing** and load balancing

## Implementation Notes

- **Built with React** and styled-components
- **Responsive design** for desktop and mobile
- **Smooth animations** with async/await
- **State management** for complex operations
- **Error handling** for edge cases

## Future Enhancements

- **Additional hash functions** (MD5, SHA variants)
- **Different collision resolution** strategies (linear probing, quadratic probing)
- **Performance metrics** and timing analysis
- **Export functionality** for hash table states
- **Custom hash function** input for advanced users
- **Load factor optimization** suggestions
- **Rehashing visualization** for dynamic resizing


### Bit Manipulation

# Bit Manipulation Visualizer

A comprehensive visualization tool for understanding bitwise operations, number representations, and advanced bit manipulation techniques through interactive demonstrations.

## Features

### 1. Core Bitwise Operations
- **AND (&)**: Performs bitwise AND operation on each bit position
- **OR (|)**: Performs bitwise OR operation on each bit position
- **XOR (^)**: Performs bitwise XOR operation on each bit position
- **NOT (~)**: Inverts all bits (unary operation)

### 2. Bit Shifting Operations
- **Left Shift (<<)**: Shifts bits to the left by specified amount
- **Right Shift (>>)**: Shifts bits to the right by specified amount

### 3. Advanced Bit Techniques
- **Count Set Bits**: Counts the number of 1s in binary representation
- **Check Power of Two**: Determines if a number is a power of 2

### 4. Interactive Visualization
- **32-bit binary representation** with bit indices
- **Real-time operation display** with step-by-step explanations
- **Decimal and hexadecimal** value display
- **Visual feedback** for different bit states

## How to Use

### Basic Operations
1. **Select Operation**: Choose from the dropdown menu
2. **Enter Numbers**: Input two numbers (or one for unary operations)
3. **Perform Operation**: Click the operation button
4. **View Results**: See the result in binary, decimal, and hex formats

### Advanced Features
- **Generate Random Numbers**: Automatically populate with random test values
- **Clear Results**: Reset the visualization
- **Real-time Updates**: See changes as you modify inputs

## Bitwise Operations Explained

### AND (&)
```
1 & 1 = 1
1 & 0 = 0
0 & 1 = 0
0 & 0 = 0
```
- **Use Case**: Masking, checking if bits are set
- **Example**: `42 & 23` masks specific bits

### OR (|)
```
1 | 1 = 1
1 | 0 = 1
0 | 1 = 1
0 | 0 = 0
```
- **Use Case**: Setting bits, combining flags
- **Example**: `42 | 23` sets specific bits

### XOR (^)
```
1 ^ 1 = 0
1 ^ 0 = 1
0 ^ 1 = 1
0 ^ 0 = 0
```
- **Use Case**: Toggling bits, finding differences
- **Example**: `42 ^ 23` toggles different bits

### NOT (~)
```
~1 = 0
~0 = 1
```
- **Use Case**: Inverting all bits
- **Example**: `~42` inverts all bits in 42

### Left Shift (<<)
```
42 << 1 = 84  (multiply by 2)
42 << 2 = 168 (multiply by 4)
```
- **Use Case**: Fast multiplication by powers of 2
- **Note**: Leftmost bits are lost

### Right Shift (>>)
```
42 >> 1 = 21  (divide by 2)
42 >> 2 = 10  (divide by 4)
```
- **Use Case**: Fast division by powers of 2
- **Note**: Rightmost bits are lost

## Advanced Techniques

### Count Set Bits
- **Algorithm**: Convert to binary and count 1s
- **Use Case**: Population count, bit density analysis
- **Complexity**: O(log n) time

### Check Power of Two
- **Algorithm**: `n > 0 && (n & (n - 1)) === 0`
- **Use Case**: Fast power-of-2 detection
- **Complexity**: O(1) time

## Technical Details

### Number Representation
- **32-bit integers**: Full 32-bit binary display
- **Negative numbers**: Handled using unsigned right shift
- **Bit indexing**: Right-to-left (0 to 31)

### Performance
- **All operations**: O(1) time complexity
- **Memory usage**: Minimal, only stores current state
- **Real-time updates**: Instantaneous operation execution

## Educational Benefits

### Visual Learning
- **See bit patterns** in real-time
- **Understand operation effects** on individual bits
- **Compare different operations** side by side
- **Learn bit indexing** and positioning

### Interactive Experimentation
- **Test various number combinations**
- **Observe bit manipulation patterns**
- **Experiment with different operations**
- **Understand bitwise arithmetic**

### Real-world Applications
- **Low-level programming** and systems programming
- **Embedded systems** and microcontroller programming
- **Algorithm optimization** and bit manipulation tricks
- **Network protocols** and data encoding

## Implementation Notes

- **Built with React** and styled-components
- **32-bit precision** for accurate representation
- **Responsive design** for all screen sizes
- **Real-time calculations** with immediate feedback
- **Error handling** for edge cases

## Future Enhancements

- **Additional operations**: Bit rotation, bit reversal
- **Custom bit patterns**: User-defined bit sequences
- **Performance metrics**: Operation timing analysis
- **Bit manipulation puzzles**: Interactive challenges
- **Assembly code generation**: Show equivalent assembly
- **Floating-point representation**: IEEE 754 visualization
- **Endianness demonstration**: Big vs little endian
- **Bit field visualization**: Structured bit layouts


### Heap

# Heap Visualizer

A comprehensive visualization tool for understanding heap data structures, heap operations, and the heap sort algorithm through interactive demonstrations.

## Features

### 1. Heap Types
- **Max Heap**: Parent node is always greater than or equal to its children
- **Min Heap**: Parent node is always less than or equal to its children

### 2. Core Operations
- **Insert**: Add new elements while maintaining heap property
- **Remove Root**: Extract root element and restore heap structure
- **Build Heap**: Convert an array into a valid heap
- **Heap Sort**: Sort elements using heap sort algorithm

### 3. Interactive Visualization
- **Tree Representation**: Visual tree structure with parent-child relationships
- **Array Representation**: Linear array view with indices
- **Real-time Updates**: See changes as operations are performed
- **Step-by-step Explanations**: Detailed descriptions of each operation

### 4. Advanced Features
- **Random Heap Generation**: Create test heaps with random values
- **Heap Statistics**: Monitor size, height, and completeness
- **Operation History**: Track all insertions and removals
- **Visual Feedback**: Color-coded nodes for different states

## How to Use

### Basic Operations
1. **Select Heap Type**: Choose between Max Heap and Min Heap
2. **Insert Elements**: Enter values and insert them into the heap
3. **Remove Root**: Extract the root element (max/min value)
4. **Build Heap**: Convert current array to valid heap structure

### Advanced Operations
- **Heap Sort**: Sort the entire heap in ascending/descending order
- **Generate Random**: Create random test data
- **Clear Heap**: Reset to empty state
- **Monitor Statistics**: Track heap properties in real-time

## Heap Operations Explained

### Insert Operation
1. **Add to End**: Place new element at the end of the array
2. **Heapify Up**: Compare with parent and swap if necessary
3. **Repeat**: Continue until heap property is satisfied
4. **Complexity**: O(log n) time complexity

### Remove Root Operation
1. **Extract Root**: Remove the root element (max/min value)
2. **Replace with Last**: Move last element to root position
3. **Heapify Down**: Compare with children and swap if necessary
4. **Complexity**: O(log n) time complexity

### Build Heap Operation
1. **Start from Last Non-leaf**: Begin at index ⌊n/2⌋ - 1
2. **Heapify Down**: Apply heapify down to each node
3. **Move Upwards**: Process nodes from bottom to top
4. **Complexity**: O(n) time complexity

### Heap Sort Algorithm
1. **Build Heap**: Convert array to heap structure
2. **Extract Elements**: Remove root elements one by one
3. **Add to Sorted**: Place extracted elements in sorted array
4. **Maintain Heap**: Restore heap property after each extraction
5. **Complexity**: O(n log n) time complexity

## Technical Details

### Heap Properties
- **Complete Binary Tree**: All levels are filled except possibly the last
- **Heap Property**: Parent-child relationships must be maintained
- **Array Representation**: Index-based parent-child calculations
- **Height**: O(log n) where n is the number of elements

### Index Calculations
- **Parent Index**: `Math.floor((index - 1) / 2)`
- **Left Child**: `2 * index + 1`
- **Right Child**: `2 * index + 2`
- **Root**: Always at index 0

### Time Complexities
- **Insert**: O(log n) - height of the tree
- **Delete**: O(log n) - height of the tree
- **Build Heap**: O(n) - amortized analysis
- **Heap Sort**: O(n log n) - n deletions of O(log n) each
- **Peek**: O(1) - root element access

## Educational Benefits

### Visual Learning
- **See tree structure** in real-time
- **Understand parent-child relationships** visually
- **Observe heap property maintenance** during operations
- **Compare tree and array representations**

### Interactive Experimentation
- **Test different heap types** (max vs min)
- **Experiment with various operations** and observe effects
- **Understand heap sort algorithm** step by step
- **Learn heap construction** from random arrays

### Real-world Applications
- **Priority Queues**: Task scheduling and event handling
- **Heap Sort**: Efficient in-place sorting algorithm
- **Graph Algorithms**: Dijkstra's and Prim's algorithms
- **Operating Systems**: Process scheduling and memory management

## Implementation Notes

- **Built with React** and styled-components
- **Real-time visualization** with smooth animations
- **Responsive design** for all screen sizes
- **State management** for complex heap operations
- **Error handling** for edge cases

## Future Enhancements

- **Additional heap types**: Binomial heap, Fibonacci heap
- **Heap operations**: Merge heaps, decrease key
- **Performance metrics**: Operation timing analysis
- **Heap comparison**: Side-by-side different heap types
- **Custom heap construction**: User-defined heap building
- **Heap animation speed**: Adjustable visualization speed
- **Export functionality**: Save heap states and operations
- **Heap validation**: Check if array satisfies heap property


## Demo Examples

# Demo Examples for Recursion & Backtracking Visualizer

## 1. Factorial Recursion Demo

**Input**: 5
**Expected Output**: 120
**Visualization**: 
- Level 0: 5! (recursive call)
- Level 1: 4! (recursive call)
- Level 2: 3! (recursive call)
- Level 3: 2! (recursive call)
- Level 4: 1! (base case, returns 1)
- Backtrack: 2! = 2 × 1 = 2
- Backtrack: 3! = 3 × 2 = 6
- Backtrack: 4! = 4 × 6 = 24
- Backtrack: 5! = 5 × 24 = 120

## 2. Fibonacci Recursion Demo

**Input**: 6
**Expected Output**: 8
**Visualization**:
- F(6) calls F(5) and F(4)
- F(5) calls F(4) and F(3)
- F(4) calls F(3) and F(2)
- F(3) calls F(2) and F(1)
- F(2) calls F(1) and F(0)
- Base cases: F(1) = 1, F(0) = 0
- Backtrack: F(2) = 1 + 0 = 1
- Backtrack: F(3) = 1 + 1 = 2
- Backtrack: F(4) = 2 + 1 = 3
- Backtrack: F(5) = 3 + 2 = 5
- Final: F(6) = 5 + 3 = 8

## 3. Tower of Hanoi Demo

**Input**: 3 disks
**Expected Moves**: 7 moves
**Visualization**:
1. Move disk 1 from Tower 1 to Tower 3
2. Move disk 2 from Tower 1 to Tower 2
3. Move disk 1 from Tower 3 to Tower 2
4. Move disk 3 from Tower 1 to Tower 3
5. Move disk 1 from Tower 2 to Tower 1
6. Move disk 2 from Tower 2 to Tower 3
7. Move disk 1 from Tower 1 to Tower 3

## 4. N-Queens Backtracking Demo

**Input**: 4×4 board
**Expected Output**: Valid queen placement
**Visualization**:
- Try placing queen at (0,0) ✓
- Try placing queen at (2,1) ✓
- Try placing queen at (1,2) ✓
- Try placing queen at (3,3) ✓
- Solution found!

**Alternative Path**:
- Try placing queen at (0,0) ✓
- Try placing queen at (2,1) ✓
- Try placing queen at (1,2) ✗ (conflict)
- Backtrack: Remove queen from (1,2)
- Try placing queen at (3,2) ✓
- Try placing queen at (1,3) ✓
- Solution found!

## 5. Maze Solver Backtracking Demo

**Input**: 5×5 maze
**Visualization**:
- Start at (0,0) 🚀
- Explore right: (0,1) ✓
- Explore right: (0,2) ✗ (wall)
- Backtrack to (0,1)
- Explore down: (1,1) ✓
- Explore right: (1,2) ✓
- Explore down: (2,2) ✓
- Continue until reaching (4,4) 🏁

## 6. Sudoku Solver Backtracking Demo

**Input**: 9×9 Sudoku puzzle
**Visualization**:
- Find empty cell at (0,0)
- Try 1: ✓ (valid)
- Find next empty cell at (0,1)
- Try 1: ✗ (conflict in row)
- Try 2: ✓ (valid)
- Continue until puzzle is solved
- If stuck, backtrack and try different numbers

## Interactive Features

### Animation Speed Control
- **Fast (500ms)**: Quick overview of algorithm
- **Medium (1000ms)**: Standard learning pace
- **Slow (3000ms)**: Detailed step-by-step analysis

### Visual States
- **Current**: Green - Currently being processed
- **Visited**: Blue - Already processed
- **Base Case**: Yellow - Recursion termination
- **Path**: Green - Valid solution path
- **Wall/Conflict**: Red - Invalid or blocked

### Operation Log
- Real-time tracking of algorithm progress
- Timestamp for each operation
- Clear indication of backtracking steps
- Success/failure messages

## Learning Tips

1. **Start Simple**: Begin with factorial (n=3) to understand basic recursion
2. **Visualize Tree**: Observe how recursive calls build the tree structure
3. **Follow Backtracking**: Watch how algorithms undo decisions and try alternatives
4. **Adjust Speed**: Use slow speed for complex algorithms like N-Queens
5. **Reset and Repeat**: Try different inputs to see pattern variations
6. **Focus on States**: Pay attention to color changes indicating algorithm state

## Common Patterns

### Recursion Patterns
- **Linear Recursion**: Factorial, GCD
- **Tree Recursion**: Fibonacci, Merge Sort
- **Tail Recursion**: Can be optimized to iteration

### Backtracking Patterns
- **Constraint Satisfaction**: N-Queens, Sudoku
- **Path Finding**: Maze Solver, Graph Coloring
- **Combinatorial**: Subset Sum, Permutations

## Performance Considerations

- **Factorial**: Linear growth, suitable for large inputs
- **Fibonacci**: Exponential growth, limit to n ≤ 20
- **Tower of Hanoi**: Exponential growth, limit to n ≤ 8
- **N-Queens**: Factorial growth, limit to n ≤ 8
- **Maze Solver**: Exponential growth, limit to n ≤ 10
- **Sudoku**: Exponential growth, may take time for complex puzzles

## Contributing
Contributions are welcome! Please open issues for bugs and feature requests and submit PRs with clear descriptions.

## License
See the license information in the repository.
# DSA-Visualizer
