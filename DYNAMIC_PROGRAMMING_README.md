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
