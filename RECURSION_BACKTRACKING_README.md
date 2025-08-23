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
